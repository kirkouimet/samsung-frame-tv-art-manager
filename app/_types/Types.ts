// Dependencies - Components
// Dependencies
import { FrameMetadata } from '@project/app/_types/FrameTypes';

export interface FrameSettings {
    ipAddress: string;
    port: number;
    timeout?: number;
    name?: string;
}

export interface FrameConnectionState {
    status: 'Connected' | 'Disconnected' | 'Connecting' | 'Error';
    lastConnected?: Date;
    errorMessage?: string;
    retryAttempt: number;
    frameMetadata?: FrameMetadata;
}

export interface Artwork {
    // File info
    id: string;
    path: string;
    filename: string;
    thumbnailPath?: string;
    hash: string;
    fileSize: number;
    format?: string;
    dimensions: {
        width: number;
        height: number;
    };
    dateCreated: Date;
    lastModified: Date;

    // TV sync status
    frameContentId?: string;
    uploadStatus: 'Pending' | 'Uploading' | 'Synced' | 'Error';
    lastSynced?: Date;
    syncError?: string;

    // Display info
    displayCount: number;
    lastDisplayed?: Date;
    displayDuration?: number;
    matteId?: string;

    // Organization
    labels: string[];
    favorite: boolean;
    hidden: boolean;
    notes?: string;

    // AI specific
    prompt?: string;
    model?: string;
    generationParams?: Record<string, unknown>;
}
