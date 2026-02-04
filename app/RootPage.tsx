'use client'; // This component uses client-only features

// Dependencies - React and Next.js
import React from 'react';

// Dependencies - Main Components
import { FrameConnectionStatusDisplay } from '@project/app/_components/FrameConnectionStatusDisplay';
import { UploadArtworkDialog } from '@project/app/_components/UploadArtworkDialog';
import { ArtworkList } from '@project/app/_components/ArtworkList';

// Dependencies - Types
import { FrameMetadata } from '@project/app/_types/FrameTypes';

// Dependencies - API
import { getClientApi } from '@project/app/_api/ClientApi';
// eslint-disable-next-line structure/network-service-rule
import { useQuery } from '@tanstack/react-query';

// Component - RootPage
export function RootPage() {
    const clientApi = getClientApi();

    // Query for artwork list
    const frameMetadataQuery = useQuery<FrameMetadata>({
        queryKey: ['frameMetadata'],
        queryFn: () => clientApi.getFrameMetadata(),
    });

    // Render the component
    return (
        <>
            {/* If not connected */}
            {frameMetadataQuery.isLoading && (
                <div className="flex h-screen w-full items-center justify-center p-8">
                    <div className="">Connecting...</div>
                </div>
            )}

            {/* If connected */}
            {frameMetadataQuery.data && (
                <>
                    {/* Navigation */}
                    <div className="sticky top-0 z-10 border-b border--0 py-3 backdrop-blur-3xl">
                        <div className="flex items-center justify-between">
                            <div className="mr-4 ml-4 font-semibold">
                                Samsung Frame TV Art Manager by Kirk Ouimet
                            </div>
                            <div className="mr-3 flex justify-end space-x-2">
                                <UploadArtworkDialog />
                                <FrameConnectionStatusDisplay />
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <ArtworkList />
                    </div>

                    {/* Footer */}
                    <div className="mb-20">
                        <div className="my-20 border-t border--0" />
                        <div className="text-center text-sm content--4">
                            &copy; 2024 Kirk Ouimet. All rights reserved.
                        </div>
                    </div>
                </>
            )}
        </>
    );
}

