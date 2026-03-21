'use client'; // Uses client-only features

// Dependencies - Frameworks
import React from 'react';

// Dependencies - Hooks
// eslint-disable-next-line structure/network-service-rule
import { useQuery } from '@tanstack/react-query';

// Dependencies - Components
import { getClientApi } from '@project/app/_api/ClientApi';
import { ArtworkList } from '@project/app/_components/ArtworkList';
import { FrameConnectionStatusDisplay } from '@project/app/_components/FrameConnectionStatusDisplay';
import { UploadArtworkDialog } from '@project/app/_components/UploadArtworkDialog';
import { FrameMetadata } from '@project/app/_types/FrameTypes';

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
                    <div className="border--0 sticky top-0 z-10 border-b py-3 backdrop-blur-3xl">
                        <div className="flex items-center justify-between">
                            <div className="ms-4 me-4 font-semibold">Samsung Frame TV Art Manager by Kirk Ouimet</div>
                            <div className="me-3 flex justify-end space-x-2">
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
                        <div className="border--0 my-20 border-t" />
                        <div className="content--4 text-center text-sm">
                            &copy; 2024 Kirk Ouimet. All rights reserved.
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
