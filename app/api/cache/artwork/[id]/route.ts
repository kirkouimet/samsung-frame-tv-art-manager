// Dependencies - Node
import fs from 'fs/promises';
import path from 'path';

// Dependencies - Next.js
import { NextRequest, NextResponse } from 'next/server';

// Dependencies - API
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

const CURRENT_ARTWORK_CACHE = path.join(process.cwd(), '.cache', 'current-artwork.json');

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
    const frameApi = getFrameApiSingleton();

    const artwork = await frameApi.artworkCache.getArtwork(id);
    if(!artwork) {
        return Response.json({ error: 'Artwork not found' }, { status: 404 });
    }
    return Response.json(artwork);
}

// Make sure to include NextRequest type
export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
    const { id } = await context.params;
    const frameApi = getFrameApiSingleton();
    console.log('DELETE request received for artwork:', id); // Add logging

    try {
        const artwork = await frameApi.artworkCache.getArtwork(id);
        if(!artwork) {
            return NextResponse.json({ error: 'Artwork not found' }, { status: 404 });
        }

        // Delete from Frame TV first
        await frameApi.deleteArtworks([artwork.contentId]);

        // Delete from cache
        await frameApi.artworkCache.deleteArtwork(id);

        // Clear current artwork cache if this was the displayed artwork
        try {
            const currentArtwork = JSON.parse(await fs.readFile(CURRENT_ARTWORK_CACHE, 'utf-8'));
            if(currentArtwork.content_id === artwork.contentId) {
                await fs.unlink(CURRENT_ARTWORK_CACHE);
            }
        } catch {
            // Ignore errors reading current artwork cache
        }

        return NextResponse.json({ success: true });
    }
    catch(error) {
        console.error('Error deleting artwork:', error);
        return NextResponse.json({ error: 'Failed to delete artwork' }, { status: 500 });
    }
}
