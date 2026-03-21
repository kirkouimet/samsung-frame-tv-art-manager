// Dependencies - Components
import { CachedArtwork } from '@project/app/_types/CacheTypes';
import { FrameMetadata, ArtModeSettings, MatteOption } from '@project/app/_types/FrameTypes';

// Class - ClientApi
// This class makes internal API calls to the Next.js backend
/* eslint-disable structure/network-service-rule */
export class ClientApi {
    private static instance: ClientApi | null = null;

    private constructor() {}

    // Function to get singleton instance
    static getInstance(): ClientApi {
        if(ClientApi.instance === null) {
            ClientApi.instance = new ClientApi();
        }
        return ClientApi.instance;
    }

    // Function to handle API responses
    private async handleResponse<T>(response: Response): Promise<T> {
        if(!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        return response.json() as Promise<T>;
    }

    // Function to get frame metadata
    async getFrameMetadata(): Promise<FrameMetadata> {
        const response = await fetch('/api/frame/metadata');
        return this.handleResponse<FrameMetadata>(response);
    }

    // Change return type to CachedArtwork[]
    async getAvailableArtwork(): Promise<CachedArtwork[]> {
        const response = await fetch('/api/cache/artwork');
        if(!response.ok) {
            throw new Error('Failed to fetch artwork');
        }
        return (await response.json()) as CachedArtwork[];
    }

    // Function to get art mode settings
    async getArtModeSettings(): Promise<ArtModeSettings> {
        const response = await fetch('/api/frame/settings');
        return this.handleResponse<ArtModeSettings>(response);
    }

    // Function to set artwork favorite status
    async setArtworkFavoriteStatus(contentId: string, status: boolean): Promise<void> {
        const response = await fetch('/api/frame/artwork/favorite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contentId, status }),
        });
        await this.handleResponse<void>(response);
    }

    // Function to get matte list
    async getMatteList(includeColors = false): Promise<MatteOption[] | [MatteOption[], MatteOption[]]> {
        const response = await fetch(`/api/frame/mattes?includeColors=${includeColors}`);
        return this.handleResponse<MatteOption[] | [MatteOption[], MatteOption[]]>(response);
    }

    // Function to display artwork
    async displayArtwork(contentId: string, show = true): Promise<{ success: boolean }> {
        const response = await fetch('/api/frame/artwork/display', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contentId, show }),
            cache: 'no-store', // Prevent caching
        });
        return this.handleResponse<{ success: boolean }>(response);
    }

    // Function to delete artworks
    async deleteArtworks(contentIds: string[]): Promise<void> {
        const response = await fetch('/api/frame/artwork', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contentIds }),
        });
        await this.handleResponse<void>(response);
    }

    // Function to delete single artwork
    async deleteArtwork(artworkId: string): Promise<void> {
        const response = await fetch(`/api/cache/artwork/${artworkId}`, {
            method: 'DELETE',
        });
        await this.handleResponse<void>(response);
    }

    // Function to upload artwork
    async uploadArtwork(file: File): Promise<string> {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('/api/frame/artwork', {
            method: 'POST',
            body: formData,
        });
        return this.handleResponse<string>(response);
    }

    // Function to get thumbnail URL
    getThumbnailUrl(artworkId: string): string {
        return `/api/cache/artwork/${artworkId}/thumbnail`;
    }

    // Function to get the currently displayed artwork content ID
    async getCurrentlyDisplayedArtworkContentId(): Promise<string | null> {
        const response = await fetch('/api/frame/artwork/current', {
            cache: 'no-store', // Prevent caching
            headers: {
                'Cache-Control': 'no-cache',
                Pragma: 'no-cache',
            },
        });
        return this.handleResponse<string>(response);
    }
}

// Export singleton getter
export const getClientApi = () => ClientApi.getInstance();
