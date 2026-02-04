// Dependencies - Next.js
import { NextRequest } from 'next/server';

// Dependencies - API
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';
import { thumbnailCache } from '@project/app/_api/ThumbnailCache';

// GET /api/frame/artwork/[contentId]/thumbnail
export async function GET(_request: NextRequest, context: { params: Promise<{ contentId: string }> }) {
    try {
        const { contentId } = await context.params;
        const frameApi = getFrameApiSingleton();

        // Get full artwork details to use for cache key
        const artworks = await frameApi.getAvailableArtwork();
        const artwork = artworks.find((a) => a.content_id === contentId);

        if(!artwork) {
            throw new Error('Artwork not found');
        }

        // Try to get from cache first
        const cachedData = await thumbnailCache.get(artwork);
        if(cachedData) {
            console.log(`[Cache] Hit for artwork ${contentId}`);
            return new Response(new Uint8Array(cachedData), {
                headers: {
                    'Content-Type': 'image/jpeg',
                    'Cache-Control': 'public, max-age=2592000', // 30 days
                    'X-Cache': 'HIT',
                },
            });
        }

        console.log(`[Cache] Miss for artwork ${contentId}`);
        const thumbnailData = await frameApi.getArtworkThumbnail(contentId);

        // Store in cache
        await thumbnailCache.set(artwork, thumbnailData);

        return new Response(new Uint8Array(thumbnailData), {
            headers: {
                'Content-Type': 'image/jpeg',
                'Cache-Control': 'public, max-age=2592000', // 30 days
                'X-Cache': 'MISS',
            },
        });
    }
    catch(error) {
        console.error('Error fetching thumbnail:', error);
        return new Response(error instanceof Error ? error.message : 'Unknown error', {
            status: 500,
        });
    }
}
