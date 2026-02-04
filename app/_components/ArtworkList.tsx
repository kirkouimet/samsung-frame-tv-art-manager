'use client'; // This component uses client-only features

// Dependencies - React and Next.js
import React from 'react';
import Image from 'next/image';

// Dependencies - Main Components
import { Button } from '@structure/source/components/buttons/Button';
import { Popover } from '@structure/source/components/popovers/Popover';

// Dependencies - Types
import { CachedArtwork } from '@project/app/_types/CacheTypes';

// Dependencies - API
import { getClientApi } from '@project/app/_api/ClientApi';
// eslint-disable-next-line structure/network-service-rule
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { broadcastQueryClient } from '@tanstack/query-broadcast-client-experimental';

// Dependencies - Assets
import { TrashSimpleIcon } from '@phosphor-icons/react/ssr';

// Dependencies - Utilities
import { dateTimeFull } from '@structure/source/utilities/time/Time';
import { mergeClassNames } from '@structure/source/utilities/style/ClassName';

// New Display Button Component
const DisplayButton = React.memo(function ({ contentId }: { contentId: string }) {
    const queryClient = useQueryClient();

    const displayArtworkMutation = useMutation({
        mutationFn: async function (contentId: string) {
            try {
                console.log('Attempting to display artwork:', contentId);
                await getClientApi().displayArtwork(contentId);
                console.log('Successfully displayed artwork:', contentId);

                // Update the query cache
                queryClient.setQueryData(['currentlyDisplayedArtworkContentId'], contentId);

                return contentId;
            }
            catch(error) {
                console.error('Error displaying artwork:', error);
                throw error;
            }
        },
        onSuccess: function (contentId: string) {
            console.log('Mutation completed successfully for:', contentId);
        },
        onError: function (error: Error) {
            console.error('Mutation failed:', error);
        },
    });

    return (
        <Button
            variant="A"
            onClick={() => displayArtworkMutation.mutate(contentId)}
            disabled={displayArtworkMutation.isPending}
            className="w-full rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
        >
            {displayArtworkMutation.isPending ? 'Displaying on Frame...' : 'Display Artwork'}
        </Button>
    );
});
DisplayButton.displayName = 'DisplayButton';

// Delete Button Component
const DeleteButton = React.memo(function ({ artwork }: { artwork: CachedArtwork }) {
    const queryClient = useQueryClient();

    const deleteArtworkMutation = useMutation({
        mutationFn: () => getClientApi().deleteArtwork(artwork.id),
        onSuccess: function () {
            // Invalidate queries to refresh the UI
            queryClient.invalidateQueries({ queryKey: ['cachedFrameArtwork'] });
            queryClient.invalidateQueries({ queryKey: ['currentArtwork'] });
        },
    });

    const handleDelete = function () {
        if(window.confirm('Are you sure you want to delete this artwork? This cannot be undone.')) {
            deleteArtworkMutation.mutate();
        }
    };

    return (
        <Button variant="A" icon={TrashSimpleIcon} onClick={handleDelete} disabled={deleteArtworkMutation.isPending} />
    );
});
DeleteButton.displayName = 'DeleteButton';

// Artwork Thumbnail Component
const ArtworkThumbnail = React.memo(({ artwork }: { artwork: CachedArtwork }) => (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
        <Image
            src={`/api/cache/artwork/${artwork.id}/thumbnail`}
            alt={`${artwork.contentId} thumbnail`}
            fill
            className="object-cover opacity-0 transition-opacity duration-300"
            onLoad={function (event) {
                const img = event.target as HTMLImageElement;
                img.classList.remove('opacity-0');
                img.classList.add('opacity-100');
                const parent = img.parentElement;
                if(parent) {
                    const overlay = parent.querySelector('[data-loading-overlay]');
                    overlay?.classList.add('hidden');
                }
            }}
            onError={function (event) {
                console.error('Image load error for artwork:', artwork.id);
                const img = event.target as HTMLImageElement;
                img.style.display = 'none';
                const parent = img.parentElement;
                if(parent) {
                    parent.innerHTML =
                        '<div class="absolute inset-0 flex items-center justify-center"><span class="text-sm text-red-500">Failed to load</span></div>';
                }
            }}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div
            data-loading-overlay
            className="absolute inset-0 flex animate-pulse items-center justify-center bg-gray-100"
        >
            <div className="text-sm text-gray-500">Loading...</div>
        </div>
    </div>
));
ArtworkThumbnail.displayName = 'ArtworkThumbnail';

// Updated ArtworkCard Component with highlight prop
const ArtworkCard = React.memo(
    ({ artwork, isCurrentlyDisplayed }: { artwork: CachedArtwork; isCurrentlyDisplayed: boolean }) => (
        <div
            className={mergeClassNames(
                'border--0 space-y-2 rounded-lg border p-4',
                isCurrentlyDisplayed && 'ring-2 ring-blue-500',
            )}
        >
            {isCurrentlyDisplayed && <div className="mb-2 text-sm font-medium text-blue-500">Currently Displayed</div>}

            <Popover
                trigger={
                    <div className="cursor-pointer hover:opacity-90">
                        <ArtworkThumbnail artwork={artwork} />
                    </div>
                }
                content={
                    // Artwork metadata
                    <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 p-4 text-xs">
                        <div className="content--4 uppercase">Cache ID</div>
                        <div>{artwork.id}</div>

                        <div className="content--4 uppercase">Content ID</div>
                        <div>{artwork.contentId}</div>

                        <div className="content--4 uppercase">Categories</div>
                        <div>{artwork.categoryIds.join(', ')}</div>

                        <div className="content--4 uppercase">Matte ID</div>
                        <div>{artwork.matteId}</div>

                        <div className="content--4 uppercase">Portrait Matte ID</div>
                        <div>{artwork.portraitMatteId}</div>

                        <div className="content--4 uppercase">Dimensions</div>
                        <div>
                            {artwork.width} × {artwork.height}
                        </div>

                        <div className="content--4 uppercase">Content Type</div>
                        <div>{artwork.contentType}</div>

                        <div className="content--4 uppercase">Slideshow</div>
                        <div>{artwork.slideshow ? 'Yes' : 'No'}</div>

                        <div className="content--4 uppercase">Image Date</div>
                        <div>{artwork.imageDate}</div>

                        <div className="content--4 uppercase">Added</div>
                        <div>{dateTimeFull(new Date(artwork.addedToCache))}</div>

                        <div className="content--4 uppercase">Updated</div>
                        <div>{dateTimeFull(new Date(artwork.lastUpdated))}</div>
                    </div>
                }
            />

            <div className="flex gap-2">
                <DisplayButton contentId={artwork.contentId} />
                <DeleteButton artwork={artwork} />
            </div>
        </div>
    ),
);
ArtworkCard.displayName = 'ArtworkCard';

// Main ArtworkList component with sorting and current artwork
export function ArtworkList() {
    const queryClient = useQueryClient();
    const clientApi = getClientApi();

    // Setup broadcast channel for cross-tab communication
    React.useEffect(
        function () {
            // Enable broadcasting of query client state across browser tabs
            broadcastQueryClient({
                queryClient,
                broadcastChannel: 'artwork-display-sync',
            });
        },
        [queryClient],
    );

    // Query for artwork list
    const frameArtworkQueryState = useQuery<CachedArtwork[]>({
        queryKey: ['cachedFrameArtwork'],
        queryFn: () => clientApi.getAvailableArtwork(),
        staleTime: 5 * 60 * 1000,
    });

    // Query for currently displayed artwork content ID
    const currentlyDisplayedArtworkContentIdQuery = useQuery({
        queryKey: ['currentlyDisplayedArtworkContentId'],
        queryFn: () => clientApi.getCurrentlyDisplayedArtworkContentId(),
    });

    // Sort artwork by content ID and memoize the result
    const sortedArtwork = React.useMemo(
        function () {
            if(!frameArtworkQueryState.data) return [];
            return [...frameArtworkQueryState.data].sort((a, b) => a.contentId.localeCompare(b.contentId));
        },
        [frameArtworkQueryState.data],
    );

    // Get current artwork ID
    const currentlyDisplayedArtworkContentId = currentlyDisplayedArtworkContentIdQuery.data;

    return (
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {frameArtworkQueryState.isLoading ? (
                <div className="p-4">Loading artwork...</div>
            ) : frameArtworkQueryState.error ? (
                <div className="p-4 text-red-500">Error loading artwork: {frameArtworkQueryState.error.message}</div>
            ) : (
                sortedArtwork.map((artwork) => (
                    <ArtworkCard
                        key={artwork.id}
                        artwork={artwork}
                        isCurrentlyDisplayed={artwork.contentId === currentlyDisplayedArtworkContentId}
                    />
                ))
            )}
        </div>
    );
}
