// Dependencies - Node
import fs from 'fs';
import path from 'path';

// Dependencies - Components
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// Function - Main
async function main() {
    // Settings for the Frame API
    const frameSettings = {
        ipAddress: '10.10.17.1',
        port: 8001,
        name: 'TestUpload',
    };

    // Create an instance of the FrameApi
    const frameApi = getFrameApiSingleton(frameSettings);

    // Add this right after the frameApi is created
    frameApi.frameWebSocketConnection.on('message', function (message) {
        console.log('[WebSocket] Received message:', JSON.stringify(message, null, 2));
    });

    try {
        // Read the file
        const filePath = path.join(__dirname, 'Arms.jpg');
        const fileData = await fs.promises.readFile(filePath);

        console.log('Uploading image:', filePath);
        console.log('File size:', fileData.length, 'bytes');

        // Convert Buffer to ArrayBuffer
        const arrayBuffer = fileData.buffer.slice(fileData.byteOffset, fileData.byteOffset + fileData.byteLength);

        // Log the exact request being sent
        const uploadOptions = {
            fileType: 'jpg' as const,
            matteId: 'none' as const,
            portraitMatteId: 'none' as const,
            date: new Date().toISOString().replace('T', ' ').split('.')[0],
        };
        console.log('[Upload] Using upload options:', uploadOptions);

        // Upload the file with settings matching the Python implementation
        const contentId = await frameApi.uploadArtwork(arrayBuffer, uploadOptions);

        console.log('Successfully uploaded. Content ID:', contentId);

        // Optional: Display the uploaded artwork
        if(contentId) {
            await frameApi.displayArtwork(contentId, true);
            console.log('Artwork is now being displayed');
        }
    }
    catch(error) {
        console.error('Test failed:', error);
        process.exit(1);
    } finally {
        // Clean up connection
        await frameApi.disconnect();
        process.exit(0);
    }
}

// Run the main function
main().catch(console.error);
