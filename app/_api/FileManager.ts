// Dependencies - Node
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';

// Dependencies - Third-party
import sharp from 'sharp';

// Dependencies - Components
import { FrameApi } from '@project/app/_api/FrameApi';
import { Artwork } from '@project/app/_types/Types';

export interface ImageInfo {
    width: number;
    height: number;
    format: string;
    size: number;
}

export class FileManager {
    private metadataPath: string;
    private watchFolder: string;
    private metadata: Map<string, Artwork> = new Map();

    constructor(
        private tvService: FrameApi,
        { metadataPath = './artwork-metadata.json', watchFolder = './artwork' } = {},
    ) {
        this.metadataPath = metadataPath;
        this.watchFolder = watchFolder;
    }

    async initialize(): Promise<void> {
        await fs.mkdir(this.watchFolder, { recursive: true });

        try {
            const data = await fs.readFile(this.metadataPath, 'utf-8');
            const savedMetadata = JSON.parse(data) as Record<string, Artwork>;
            this.metadata = new Map(Object.entries(savedMetadata));
        }
        catch(error) {
            if((error as NodeJS.ErrnoException).code !== 'ENOENT') {
                console.error('Error loading metadata:', error);
            }
        }

        // Verify files and update metadata with any missing image info
        for(const [id, meta] of this.metadata.entries()) {
            try {
                await fs.access(meta.path);
                // Update image info if dimensions are missing
                if(!meta.dimensions || !meta.format) {
                    const imageInfo = await this.getImageInfo(meta.path);
                    meta.dimensions = {
                        width: imageInfo.width,
                        height: imageInfo.height,
                    };
                    meta.format = imageInfo.format;
                }
            } catch {
                this.metadata.delete(id);
            }
        }

        await this.saveMetadata();
    }

    private async saveMetadata(): Promise<void> {
        const data = Object.fromEntries(this.metadata);
        await fs.writeFile(this.metadataPath, JSON.stringify(data, null, 4), 'utf-8');
    }

    private async calculateFileHash(filePath: string): Promise<string> {
        const fileBuffer = await fs.readFile(filePath);
        return crypto.createHash('sha256').update(fileBuffer).digest('hex');
    }

    private async getImageInfo(filePath: string): Promise<ImageInfo> {
        try {
            const image = sharp(filePath);
            const metadata = await image.metadata();
            const stats = await fs.stat(filePath);

            if(!metadata.width || !metadata.height || !metadata.format) {
                throw new Error('Unable to read image dimensions or format');
            }

            return {
                width: metadata.width,
                height: metadata.height,
                format: metadata.format,
                size: stats.size,
            };
        }
        catch(error) {
            console.error(`Error processing image ${filePath}:`, error);
            throw new Error(`Invalid image file: ${filePath}`, { cause: error });
        }
    }

    private async generateThumbnail(filePath: string, maxWidth = 300, maxHeight = 300): Promise<Buffer> {
        try {
            return await sharp(filePath)
                .resize(maxWidth, maxHeight, {
                    fit: 'inside',
                    withoutEnlargement: true,
                })
                .jpeg({
                    quality: 80,
                    progressive: true,
                })
                .toBuffer();
        }
        catch(error) {
            console.error(`Error generating thumbnail for ${filePath}:`, error);
            throw new Error(`Failed to generate thumbnail: ${filePath}`, { cause: error });
        }
    }

    async addFile(filePath: string, labels: string[] = []): Promise<Artwork> {
        // Verify file exists
        await fs.access(filePath);

        // Get image info and validate format
        const imageInfo = await this.getImageInfo(filePath);
        const allowedFormats = ['jpeg', 'jpg', 'png'];

        if(!allowedFormats.includes(imageInfo.format.toLowerCase())) {
            throw new Error(`Unsupported image format: ${imageInfo.format}`);
        }

        // Calculate hash
        const hash = await this.calculateFileHash(filePath);

        // Generate thumbnail path
        const thumbnailFilename = `${hash}-thumb.jpg`;
        const thumbnailPath = path.join(this.watchFolder, 'thumbnails', thumbnailFilename);

        // Ensure thumbnails directory exists
        await fs.mkdir(path.join(this.watchFolder, 'thumbnails'), { recursive: true });

        // Generate and save thumbnail
        const thumbnailBuffer = await this.generateThumbnail(filePath);
        await fs.writeFile(thumbnailPath, thumbnailBuffer);

        // Create new metadata entry
        const metadata: Artwork = {
            id: crypto.randomUUID(),
            path: filePath,
            filename: path.basename(filePath),
            thumbnailPath,
            hash,
            fileSize: imageInfo.size,
            format: imageInfo.format.toLowerCase(),
            dimensions: {
                width: imageInfo.width,
                height: imageInfo.height,
            },
            dateCreated: new Date(),
            lastModified: new Date(),
            uploadStatus: 'Pending',
            displayCount: 0,
            labels,
            favorite: false,
            hidden: false,
        };

        this.metadata.set(metadata.id, metadata);
        await this.saveMetadata();

        return metadata;
    }

    async syncFile(metadata: Artwork): Promise<void> {
        try {
            metadata.uploadStatus = 'Uploading';
            await this.saveMetadata();

            // Optimize image if necessary
            let fileBuffer: Buffer;
            if(metadata.dimensions.width > 3840 || metadata.dimensions.height > 2160) {
                fileBuffer = await sharp(metadata.path)
                    .resize(3840, 2160, {
                        fit: 'inside',
                        withoutEnlargement: true,
                    })
                    .toBuffer();
            }
            else {
                fileBuffer = await fs.readFile(metadata.path);
            }

            // Upload to TV - convert Buffer to ArrayBuffer
            const arrayBuffer = fileBuffer.buffer.slice(
                fileBuffer.byteOffset,
                fileBuffer.byteOffset + fileBuffer.byteLength,
            ) as ArrayBuffer;
            metadata.frameContentId = await this.tvService.uploadArtwork(arrayBuffer, {
                fileType: metadata.format as 'jpg' | 'jpeg' | 'png',
            });

            metadata.uploadStatus = 'Synced';
            metadata.lastSynced = new Date();
            metadata.syncError = undefined;

            await this.saveMetadata();
        }
        catch(error) {
            metadata.uploadStatus = 'Error';
            metadata.syncError = error instanceof Error ? error.message : 'Unknown error';
            await this.saveMetadata();
            throw error;
        }
    }

    // ... rest of the class methods remain the same ...
}

export default FileManager;
