// Dependencies - Frameworks
import { NextRequest } from 'next/server';

// Dependencies - Components
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET /api/cache/artwork/[id]/thumbnail
export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
    // console.log('[Thumbnail] Request for ID:', id);
    const frameApi = getFrameApiSingleton();

    try {
        const artwork = await frameApi.artworkCache.getArtwork(id);
        if(!artwork) {
            return new Response('Artwork not found', { status: 404 });
        }

        let thumbnail = await frameApi.artworkCache.getThumbnail(artwork.id);

        // If thumbnail doesn't exist in cache, fetch it
        if(!thumbnail) {
            thumbnail = await frameApi.getArtworkThumbnail(artwork.contentId);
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
