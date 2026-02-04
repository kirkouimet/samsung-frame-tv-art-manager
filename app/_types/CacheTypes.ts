export interface CachedArtwork {
    id: string; // Generated stable hash
    contentId: string; // Original content_id
    categoryIds: string[];
    matteId: string;
    portraitMatteId: string;
    width: number;
    height: number;
    slideshow: boolean;
    imageDate: string;
    contentType: string;
    thumbnailPath: string; // Path to cached image file
    addedToCache: string; // ISO date string
    lastUpdated: string; // ISO date string
}

export interface ArtworkCacheData {
    lastRefreshed: string; // ISO date string
    artworks: CachedArtwork[];
}
