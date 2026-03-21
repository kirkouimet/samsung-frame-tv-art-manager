// Dependencies - Frameworks
import { NextRequest } from 'next/server';

// Dependencies - Components
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET /api/frame/artwork
export async function GET(request: NextRequest) {
    try {
        // Get the singleton instance of the FrameApi
        const frameApi = getFrameApiSingleton();

        // Get the category from query parameters
        const urlSearchParameters = request.nextUrl.searchParams;
        const categoryId = urlSearchParameters.get('categoryId') || undefined;

        // Get available artwork
        const artwork = await frameApi.getAvailableArtwork(categoryId);

        // Return the artwork as JSON
        return Response.json(artwork);
    }
    catch(error) {
        // Return an error response
        console.error('Error fetching artwork:', error);
        return new Response(error instanceof Error ? error.message : 'Unknown error', {
            status: 500,
        });
    }
}

// DELETE /api/frame/artwork
export async function DELETE(request: NextRequest) {
    try {
        const body = (await request.json()) as { contentIds?: string[] };
        const { contentIds } = body;

        if(!contentIds || !Array.isArray(contentIds) || contentIds.length === 0) {
            return Response.json({ success: false, error: 'contentIds array required' }, { status: 400 });
        }

        const frameApi = getFrameApiSingleton();
        await frameApi.deleteArtworks(contentIds);

        return Response.json({ success: true, deleted: contentIds.length });
    }
    catch(error) {
        console.error('Error deleting artwork:', error);
        return Response.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 },
        );
    }
}

// POST /api/frame/artwork
export async function POST(request: NextRequest) {
    try {
        // Get FormData from request
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if(!file) {
            return Response.json({ success: false, error: 'No file provided' }, { status: 400 });
        }

        // Validate file type
        if(!file.type.startsWith('image/')) {
            return Response.json({ success: false, error: 'File must be an image' }, { status: 400 });
        }

        // Get file as ArrayBuffer
        const fileBuffer = await file.arrayBuffer();

        // Get the FrameApi instance
        const frameApi = getFrameApiSingleton();

        // Upload the file and get content ID
        const contentId = await frameApi.uploadArtwork(fileBuffer, {
            fileType: file.type === 'image/png' ? 'png' : 'jpg',
            date: new Date().toISOString().replace('T', ' ').split('.')[0],
        });

        // Update artwork cache
        await frameApi.artworkCache.updateArtworks([
            {
                content_id: contentId,
                category_id: 'my_photos',
                matte_id: 'none',
                portrait_matte_id: 'none',
                width: 0, // These will be updated when the artwork list is refreshed
                height: 0,
                slideshow: 'false',
                image_date: new Date().toISOString().replace('T', ' ').split('.')[0]!,
                content_type: 'photo',
            },
        ]);

        // Return success response with content ID
        return Response.json({ success: true, contentId });
    }
    catch(error) {
        console.error('Error uploading artwork:', error);
        return Response.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            },
            { status: 500 },
        );
    }
}
