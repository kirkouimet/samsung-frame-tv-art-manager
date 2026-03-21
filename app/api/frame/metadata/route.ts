// Dependencies - Components
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// GET /api/frame/metadata
export async function GET() {
    try {
        // Get the singleton instance of the FrameApi
        const frameApi = getFrameApiSingleton();

        // Get the metadata
        const frameMetadata = await frameApi.getFrameMetadata();

        // Return the metadata as JSON
        return Response.json(frameMetadata);
    }
    catch(error) {
        // Return an error response
        console.error('Error fetching Frame metadata:', error);
        return new Response(error instanceof Error ? error.message : 'Unknown error', {
            status: 500,
        });
    }
}
