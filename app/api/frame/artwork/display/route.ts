// Dependencies - Next.js
import { NextRequest, NextResponse } from 'next/server';

// Dependencies - API
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// POST /api/frame/artwork/display
export async function POST(request: NextRequest) {
    try {
        // Get the request body
        const body = (await request.json()) as { contentId?: string; show?: boolean };
        const { contentId, show = true } = body;

        // Validate contentId
        if(!contentId) {
            return NextResponse.json({ success: false, error: 'Content ID is required' }, { status: 400 });
        }

        // Get the singleton instance of the FrameApi
        const frameApi = getFrameApiSingleton();

        // Display the artwork
        await frameApi.displayArtwork(contentId, show);
        console.log('Successfully displayed artwork:', contentId);

        // Return success response
        return NextResponse.json({ success: true });
    }
    catch(error) {
        console.error('Error displaying artwork:', error);
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 },
        );
    }
}
