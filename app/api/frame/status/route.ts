// Dependencies - API
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET /api/frame/status
// Returns the current state of the Frame TV
// - isArtMode: true if displaying art (safe to change), false if someone is watching TV
// - canChangeArt: convenience flag, true when it's safe to push new art
// - currentArtwork: what's currently displayed (if in art mode)
export async function GET() {
    try {
        // Get the singleton instance of the FrameApi
        const frameApi = getFrameApiSingleton();

        // Get art mode status
        const isArtMode = await frameApi.isArtModeEnabled();

        // Get current artwork if in art mode
        let currentArtwork = null;
        if(isArtMode) {
            try {
                currentArtwork = await frameApi.getCurrentArtwork();
            }
            catch {
                // Ignore errors getting current artwork
            }
        }

        // Return the status
        return Response.json({
            isArtMode,
            canChangeArt: isArtMode, // Only change art when TV is in art mode, not when someone is watching
            currentArtwork,
        });
    }
    catch(error) {
        // Return an error response
        console.error('Error fetching Frame status:', error);
        return new Response(error instanceof Error ? error.message : 'Unknown error', {
            status: 500,
        });
    }
}
