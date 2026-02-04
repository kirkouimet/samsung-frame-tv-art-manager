'use client'; // This component uses client-only features

// Dependencies - React and Next.js
import React from 'react';

// Dependencies - Main Components
import { Popover } from '@structure/source/components/popovers/Popover';
import { Button } from '@structure/source/components/buttons/Button';

// Dependencies - Types
import { FrameMetadata } from '@project/app/_types/FrameTypes';

// Dependencies - API
import { getClientApi } from '@project/app/_api/ClientApi';
// eslint-disable-next-line structure/network-service-rule
import { useQuery } from '@tanstack/react-query';

// Dependencies - Utilities
import { mergeClassNames } from '@structure/source/utilities/style/ClassName';

// Component - FrameConnectionStatusDisplay
export function FrameConnectionStatusDisplay() {
    const clientApi = getClientApi();

    // Query for frame metadata
    const frameMetadataQuery = useQuery<FrameMetadata>({
        queryKey: ['frameMetadata'],
        queryFn: () => clientApi.getFrameMetadata(),
    });

    // Render the component
    return (
        <Popover
            content={
                <div className="max-h-[80vh] w-[600px] space-y-4 overflow-y-auto p-4">
                    <h3 className="border-b border--0 pb-2 text-lg font-semibold">Frame Device Details</h3>

                    {/* Device Information Section */}
                    {frameMetadataQuery.data && (
                        <div className="space-y-2">
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div>Model Name</div>
                                <div>{frameMetadataQuery.data.device.modelName}</div>
                                <div>Model</div>
                                <div>{frameMetadataQuery.data.device.model}</div>
                                <div>Type</div>
                                <div>{frameMetadataQuery.data.device.type}</div>
                                <div>Name</div>
                                <div>{frameMetadataQuery.data.device.name}</div>
                                <div>Description</div>
                                <div>{frameMetadataQuery.data.device.description}</div>
                                <div>Firmware Version</div>
                                <div>{frameMetadataQuery.data.device.firmwareVersion}</div>
                                <div>Network Type</div>
                                <div>{frameMetadataQuery.data.device.networkType}</div>
                                <div>IP</div>
                                <div>{frameMetadataQuery.data.device.ip}</div>
                                <div>MAC Address</div>
                                <div>{frameMetadataQuery.data.device.wifiMac}</div>
                                <div>Resolution</div>
                                <div>{frameMetadataQuery.data.device.resolution}</div>
                                <div>OS</div>
                                <div>{frameMetadataQuery.data.device.OS}</div>
                                <div>Country Code</div>
                                <div>{frameMetadataQuery.data.device.countryCode}</div>
                                <div>Language</div>
                                <div>{frameMetadataQuery.data.device.Language}</div>
                                <div>Device ID</div>
                                <div>{frameMetadataQuery.data.device.duid}</div>
                                <div>UDN</div>
                                <div>{frameMetadataQuery.data.device.udn}</div>
                            </div>
                        </div>
                    )}

                    {/* Features Section */}
                    {frameMetadataQuery.data && (
                        <div className="space-y-2">
                            <h4 className="font-medium">Features</h4>
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div>Frame TV Support</div>
                                <div>{frameMetadataQuery.data.device.FrameTVSupport}</div>
                                <div>Developer Mode</div>
                                <div>{frameMetadataQuery.data.device.developerMode}</div>
                                <div>Power State</div>
                                <div>{frameMetadataQuery.data.device.PowerState}</div>
                                <div>Voice Support</div>
                                <div>{frameMetadataQuery.data.device.VoiceSupport}</div>
                                <div>Wall Service</div>
                                <div>{frameMetadataQuery.data.device.WallService}</div>
                                <div>Wall Screen Ratio</div>
                                <div>{frameMetadataQuery.data.device.WallScreenRatio}</div>
                                <div>Edge Blending Support</div>
                                <div>{frameMetadataQuery.data.device.EdgeBlendingSupport}</div>
                                <div>GamePad Support</div>
                                <div>{frameMetadataQuery.data.device.GamePadSupport}</div>
                                <div>IME Synced Support</div>
                                <div>{frameMetadataQuery.data.device.ImeSyncedSupport}</div>
                                <div>Token Auth Support</div>
                                <div>{frameMetadataQuery.data.device.TokenAuthSupport}</div>
                            </div>
                        </div>
                    )}
                </div>
            }
            trigger={
                <Button variant="A">
                    <div className="flex items-center gap-2">
                        <div
                            className={mergeClassNames(
                                'h-2 w-2 rounded-full',
                                frameMetadataQuery.data ? 'bg-green-500' : 'bg-yellow-500',
                            )}
                        />
                        <span className="capitalize">{frameMetadataQuery.data ? 'Connected' : 'Connecting...'}</span>
                    </div>
                </Button>
            }
        />
    );
}

