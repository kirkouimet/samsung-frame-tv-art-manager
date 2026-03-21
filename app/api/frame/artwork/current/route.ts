// Dependencies - Frameworks
import { NextResponse } from 'next/server';

// Dependencies - Components
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET - Return current artwork from memory or fetch from Frame TV
export async function GET() {
    const frameApi = getFrameApiSingleton();

    const headers = {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        Pragma: 'no-cache',
        Expires: '0',
    };

    // If we have the state in memory, return it
    if(frameApi.currentlyDisplayedArtworkContentId) {
        return NextResponse.json(frameApi.currentlyDisplayedArtworkContentId, { headers });
    }

    // Check if WebSocket is connected before trying to fetch
    if(!frameApi.frameWebSocketConnection.isConnected()) {
        return NextResponse.json(null, { headers });
    }

    // Try to fetch from Frame TV with a short timeout
    try {
        const freshArtwork = await Promise.race([
            frameApi.getCurrentArtwork(),
            new Promise<null>((resolve) => setTimeout(() => resolve(null), 5000)),
        ]);

        if(freshArtwork) {
            frameApi.currentlyDisplayedArtworkContentId = freshArtwork.content_id;
            return NextResponse.json(frameApi.currentlyDisplayedArtworkContentId, { headers });
        }

        return NextResponse.json(null, { headers });
    } catch {
        // Return null gracefully instead of erroring
        return NextResponse.json(null, { headers });
    }
}
