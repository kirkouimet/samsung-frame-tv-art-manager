// Dependencies - Node
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

// Dependencies - Types
import { ArtModeArtwork } from '@project/app/_types/FrameTypes';
import { CachedArtwork, ArtworkCacheData } from '@project/app/_types/CacheTypes';

// Class - ArtworkCache
export class ArtworkCache {
    cacheFile: string;
    cacheDir: string;
    data: ArtworkCacheData = { lastRefreshed: '', artworks: [] };
    loaded = false;

    constructor() {
        this.cacheFile = path.join(process.cwd(), '.cache', 'artwork-cache.json');
        this.cacheDir = path.join(process.cwd(), '.cache', 'thumbnails');
    }

    generateId(artwork: ArtModeArtwork): string {
        const data = JSON.stringify({
            content_id: artwork.content_id,
            // Remove category_id from ID generation
            matte_id: artwork.matte_id,
            portrait_matte_id: artwork.portrait_matte_id,
            width: artwork.width,
            height: artwork.height,
            content_type: artwork.content_type,
            slideshow: artwork.slideshow,
            image_date: artwork.image_date,
        });
        return crypto.createHash('sha256').update(data).digest('hex');
    }

    public convertToCache(artwork: ArtModeArtwork): CachedArtwork {
        const id = this.generateId(artwork);
        return {
            id,
            contentId: artwork.content_id,
            categoryIds: [artwork.category_id], // Initialize with single category
            matteId: artwork.matte_id,
            portraitMatteId: artwork.portrait_matte_id,
            width: artwork.width,
            height: artwork.height,
            slideshow: artwork.slideshow === 'true',
            imageDate: artwork.image_date,
            contentType: artwork.content_type,
            thumbnailPath: `${id}.jpg`,
            addedToCache: new Date().toISOString(),
            lastUpdated: new Date().toISOString(),
        };
    }

    async load(): Promise<void> {
        if(this.loaded) {
            // console.log('[Cache] Already loaded');
            return;
        }

        try {
            // Ensure cache directory exists
            await fs.mkdir(path.dirname(this.cacheFile), { recursive: true });

            // console.log('[Cache] Loading from:', this.cacheFile);
            const data = await fs.readFile(this.cacheFile, 'utf-8');
            this.data = JSON.parse(data);
            this.loaded = true;
            console.log(`[Cache] Loaded ${this.data.artworks.length} artworks`);
        }
        catch {
            console.log('[Cache] No existing cache found or error reading cache, initializing empty cache');
            this.data = { lastRefreshed: new Date().toISOString(), artworks: [] };
            await this.save();
            this.loaded = true;
        }
    }

    async save(): Promise<void> {
        try {
            const cacheDir = path.dirname(this.cacheFile);

            // Ensure cache directory exists
            await fs.mkdir(cacheDir, { recursive: true });

            // Save with pretty formatting
            const jsonData = JSON.stringify(this.data, null, 4);

            // Write to a temporary file first
            const tempFile = `${this.cacheFile}.tmp`;
            await fs.writeFile(tempFile, jsonData, 'utf-8');

            // Rename temporary file to actual cache file (atomic operation)
            await fs.rename(tempFile, this.cacheFile);

            console.log(`[Cache] Saved ${this.data.artworks.length} artworks to ${this.cacheFile}`);

            // Debug: Check if file exists after saving
            const stats = await fs.stat(this.cacheFile);
            console.log(`[Cache] File size: ${stats.size} bytes`);
        }
        catch(error) {
            console.error('[Cache] Error saving cache file:', error);
            // Log more details about the error
            if(error instanceof Error) {
                console.error('[Cache] Error details:', {
                    message: error.message,
                    stack: error.stack,
                    cacheFile: this.cacheFile,
                });
            }
            throw error;
        }
    }

    async updateArtworks(artworks: ArtModeArtwork[]): Promise<void> {
        await this.load();

        const artworkMap = new Map<string, CachedArtwork>();

        for(const artwork of artworks) {
            const existingArtwork = artworkMap.get(artwork.content_id);
            if(existingArtwork) {
                // Add category if it doesn't exist
                if(!existingArtwork.categoryIds.includes(artwork.category_id)) {
                    existingArtwork.categoryIds.push(artwork.category_id);
                    existingArtwork.lastUpdated = new Date().toISOString();
                }
            }
            else {
                artworkMap.set(artwork.content_id, this.convertToCache(artwork));
            }
        }

        this.data = {
            lastRefreshed: new Date().toISOString(),
            artworks: Array.from(artworkMap.values()),
        };

        await this.save();
    }

    async getArtwork(id: string): Promise<CachedArtwork | null> {
        await this.load();
        return this.data.artworks.find((a: CachedArtwork) => a.id === id || a.contentId === id) || null;
    }

    async getAllArtworks(): Promise<CachedArtwork[]> {
        await this.load();
        return this.data.artworks;
    }

    async saveThumbnail(artworkId: string, data: Buffer): Promise<void> {
        try {
            await fs.mkdir(this.cacheDir, { recursive: true });
            const thumbnailPath = path.join(this.cacheDir, `${artworkId}.jpg`);
            console.log('[Cache] Saving thumbnail to:', thumbnailPath);
            await fs.writeFile(thumbnailPath, data);
            console.log('[Cache] Thumbnail saved successfully');
        }
        catch(error) {
            console.error('[Cache] Error saving thumbnail:', error);
            throw error;
        }
    }

    async getThumbnail(artworkId: string): Promise<Buffer | null> {
        try {
            const thumbnailPath = path.join(this.cacheDir, `${artworkId}.jpg`);
            // console.log('[Cache] Reading thumbnail from:', thumbnailPath);
            const data = await fs.readFile(thumbnailPath);
            // console.log('[Cache] Thumbnail read successfully, size:', data.length);
            return data;
        }
        catch(error) {
            console.error('[Cache] Error reading thumbnail:', error);
            return null;
        }
    }

    // Function to delete artwork from cache
    async deleteArtwork(id: string): Promise<void> {
        await this.load();

        // Find artwork index
        const index = this.data.artworks.findIndex((a: CachedArtwork) => a.id === id || a.contentId === id);
        if(index === -1) {
            throw new Error('Artwork not found');
        }

        // Remove artwork from array
        this.data.artworks.splice(index, 1);

        // Try to delete thumbnail file
        try {
            await fs.unlink(this.getThumbnailPath(id));
        } catch {
            // Ignore errors deleting thumbnail
            console.log('[Cache] No thumbnail found to delete for:', id);
        }

        // Save updated cache
        await this.save();
        console.log('[Cache] Deleted artwork:', id);
    }

    // Update this method to match the API route structure
    getThumbnailUrl(artworkId: string): string {
        return `/api/cache/artwork/${artworkId}/thumbnail`;
    }

    getThumbnailPath(artworkId: string): string {
        return path.join(this.cacheDir, `${artworkId}.jpg`);
    }

    async thumbnailExists(artworkId: string): Promise<boolean> {
        try {
            await fs.access(this.getThumbnailPath(artworkId));
            return true;
        } catch {
            return false;
        }
    }

    getLastRefreshed(): Date | null {
        return this.data.lastRefreshed ? new Date(this.data.lastRefreshed) : null;
    }
}
