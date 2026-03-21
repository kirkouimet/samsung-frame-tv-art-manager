// Dependencies - Components
import { getFrameApiSingleton } from '@project/app/_api/FrameApi';

// Function - Main
async function main() {
    // Settings for the Frame API
    const frameSettings = {
        ipAddress: '10.10.17.1',
        port: 8001,
        name: 'TestConnection',
    };

    // Create an instance of the FrameApi
    const frameApi = getFrameApiSingleton(frameSettings);

    try {
        // Get artwork list
        const availableArtwork = await frameApi.getAvailableArtwork();
        console.log('\nFound artwork:', availableArtwork?.length || 0);

        // Print details of all artworks
        // availableArtwork?.forEach((art, index) => {
        //     console.log(index + 1, art);
        // });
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
