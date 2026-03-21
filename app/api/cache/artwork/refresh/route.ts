// Dependencies - Components
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET /api/cache/artwork/refresh
export async function GET() {
    try {
        const frameApi = getFrameApiSingleton();
        const artworks = await frameApi.getAvailableArtwork();
        await frameApi.artworkCache.updateArtworks(artworks);

        return Response.json({ success: true });
    }
    catch(error) {
        console.error('[API] Error refreshing cache:', error);
        return Response.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
    }
}
