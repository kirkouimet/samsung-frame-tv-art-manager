// Dependencies - Next.js
import { NextResponse } from 'next/server';

// Dependencies - API
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET - Return current artwork from memory or fetch from Frame TV
export async function GET() {
    const frameApi = getFrameApiSingleton();

    try {
        // If we have the state in memory, return it
        if(frameApi.currentlyDisplayedArtworkContentId) {
            return NextResponse.json(frameApi.currentlyDisplayedArtworkContentId, {
                headers: {
                    'Cache-Control': 'no-store, no-cache, must-revalidate',
                    Pragma: 'no-cache',
                    Expires: '0',
                },
            });
        }

        // If no state in memory, fetch from Frame TV and store it
        const freshArtwork = await frameApi.getCurrentArtwork();
        frameApi.currentlyDisplayedArtworkContentId = freshArtwork.content_id;

        return NextResponse.json(frameApi.currentlyDisplayedArtworkContentId, {
            headers: {
                'Cache-Control': 'no-store, no-cache, must-revalidate',
                Pragma: 'no-cache',
                Expires: '0',
            },
        });
    }
    catch(error) {
        console.error('Error getting current artwork:', error);
        return NextResponse.json({ error: 'Failed to get current artwork' }, { status: 500 });
    }
}
