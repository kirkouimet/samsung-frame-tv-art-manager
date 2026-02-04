// Dependencies - API
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET /api/cache/artwork
export async function GET() {
    try {
        const frameApi = getFrameApiSingleton();

        // Fetch artworks from cache
        const artworks = await frameApi.artworkCache.getAllArtworks();

        // Get the last refreshed date
        const lastRefreshed = frameApi.artworkCache.getLastRefreshed();

        // The cache is considered stale if it has never been refreshed
        const isStale = !lastRefreshed;

        // If the cache is empty or stale, fetch from Frame TV
        if(artworks.length === 0 || isStale) {
            console.log('[API] Cache empty or stale, fetching from Frame TV...');

            const freshArtworks = await frameApi.getAvailableArtwork();

            // Debug log
            console.log('[API] Got fresh artworks:', freshArtworks.length);

            // First update the artwork cache to ensure IDs are generated
            await frameApi.artworkCache.updateArtworks(freshArtworks);
            const cachedArtworks = await frameApi.artworkCache.getAllArtworks();

            return Response.json(cachedArtworks);
        }

        return Response.json(artworks);
    }
    catch(error) {
        console.error('[API] Error fetching artworks:', error);
        return Response.json({ error: 'Failed to fetch artworks' }, { status: 500 });
    }
}
