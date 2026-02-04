// Dependencies - Next.js
import { NextRequest } from 'next/server';

// Dependencies - API
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET /api/cache/artwork/[id]/thumbnail
export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
    // console.log('[Thumbnail] Request for ID:', id);
    const frameApi = getFrameApiSingleton();

    try {
        const artwork = await frameApi.artworkCache.getArtwork(id);
        if(!artwork) {
            console.log('[Thumbnail] Artwork not found for ID:', id);
            return new Response('Artwork not found', { status: 404 });
        }

        let thumbnail = await frameApi.artworkCache.getThumbnail(artwork.id);

        // If thumbnail doesn't exist in cache, fetch it
        if(!thumbnail) {
            console.log('[Thumbnail] Not in cache, fetching from Frame TV...');
            thumbnail = await frameApi.getArtworkThumbnail(artwork.contentId);

            // Save to cache
            console.log('[Thumbnail] Saving to cache...');
            await frameApi.artworkCache.saveThumbnail(artwork.id, thumbnail);
        }

        // console.log('[Thumbnail] Serving thumbnail, size:', thumbnail.length);
        return new Response(new Uint8Array(thumbnail), {
            headers: {
                'Content-Type': 'image/jpeg',
                'Cache-Control': 'public, max-age=31536000', // 1 year
            },
        });
    }
    catch(error) {
        console.error('[Thumbnail] Error:', error);
        return new Response('Error fetching thumbnail', { status: 500 });
    }
}
