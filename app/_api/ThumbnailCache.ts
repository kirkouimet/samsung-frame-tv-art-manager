// Dependencies - Node
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';

interface ArtworkIdentifier {
    content_id: string;
    category_id: string;
    matte_id: string;
    portrait_matte_id: string;
    width: number;
    height: number;
    content_type: string;
    slideshow: string;
    image_date: string;
}

export class ThumbnailCache {
    private cacheDir: string;

    constructor(cacheDir = path.join(process.cwd(), '.cache', 'thumbnails')) {
        this.cacheDir = cacheDir;
    }

    private generateCacheKey(artwork: ArtworkIdentifier): string {
        // Create a stable string representation of all artwork properties
        const keyString = JSON.stringify(
            {
                content_id: artwork.content_id,
                category_id: artwork.category_id,
                matte_id: artwork.matte_id,
                portrait_matte_id: artwork.portrait_matte_id,
                width: artwork.width,
                height: artwork.height,
                content_type: artwork.content_type,
                slideshow: artwork.slideshow,
                image_date: artwork.image_date,
            },
            Object.keys(artwork).sort(),
        ); // Sort keys for consistent ordering

        // Generate SHA-256 hash of the key string
        return crypto.createHash('sha256').update(keyString).digest('hex');
    }

    async get(artwork: ArtworkIdentifier): Promise<Buffer | null> {
        const cacheKey = this.generateCacheKey(artwork);
        const cachePath = path.join(this.cacheDir, `${cacheKey}.jpg`);

        try {
            const stats = await fs.stat(cachePath);
            // Optional: Check if cache is too old
            const cacheAge = Date.now() - stats.mtimeMs;
            if(cacheAge > 30 * 24 * 60 * 60 * 1000) {
                // 30 days
                return null;
            }
            return await fs.readFile(cachePath);
        } catch {
            return null;
        }
    }

    async set(artwork: ArtworkIdentifier, data: Buffer): Promise<void> {
        const cacheKey = this.generateCacheKey(artwork);
        await fs.mkdir(this.cacheDir, { recursive: true });
        await fs.writeFile(path.join(this.cacheDir, `${cacheKey}.jpg`), data);
    }

    async clear(): Promise<void> {
        try {
            await fs.rm(this.cacheDir, { recursive: true, force: true });
            await fs.mkdir(this.cacheDir, { recursive: true });
        }
        catch(error) {
            console.error('Error clearing cache:', error);
        }
    }
}

// Export singleton instance
export const thumbnailCache = new ThumbnailCache();
