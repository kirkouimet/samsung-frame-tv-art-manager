'use client'; // Uses client-only features

// Dependencies - Frameworks
import React from 'react';

// Dependencies - Hooks
// eslint-disable-next-line structure/network-service-rule
import { useMutation, useQueryClient } from '@tanstack/react-query';

// Dependencies - Components
import { getClientApi } from '@project/app/_api/ClientApi';
import { Button } from '@structure/source/components/buttons/Button';
import { Dialog } from '@structure/source/components/dialogs/Dialog';
import { Image } from '@structure/source/components/images/Image';

// Dependencies - Assets
import { ImageIcon } from '@phosphor-icons/react/ssr';

// Component - UploadArtworkDialog
export function UploadArtworkDialog() {
    // Refs
    const fileInputReference = React.useRef<HTMLInputElement>(null);
    const dropZoneReference = React.useRef<HTMLDivElement>(null);

    // State
    const [open, setOpen] = React.useState(false);
    const [file, setFile] = React.useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
    const [isDragging, setIsDragging] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    // Query client for cache invalidation
    const queryClient = useQueryClient();

    // Upload mutation
    const uploadMutation = useMutation({
        mutationFn: async function (file: File) {
            try {
                // Reset state
                setError(null);

                // Validate file
                if(!file.type.includes('image/')) {
                    throw new Error('Please select an image file');
                }

                if(file.size > 20 * 1024 * 1024) {
                    throw new Error('File size must be less than 20MB');
                }

                // Upload the file
                const contentId = await getClientApi().uploadArtwork(file);

                // Reset state and close dialog
                setFile(null);
                setPreviewUrl(null);
                setOpen(false);

                return contentId;
            }
            catch(error) {
                console.error('Upload error:', error);
                setError(error instanceof Error ? error.message : 'Upload failed');
                throw error;
            }
        },
        onSuccess: function () {
            // Invalidate queries to refresh the artwork list
            queryClient.invalidateQueries({ queryKey: ['cachedFrameArtwork'] });
        },
    });

    // File selection handler
    function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
        const selectedFile = event.target.files?.[0];
        if(selectedFile) {
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile));
            setError(null);
        }
    }

    // Drag and drop handlers
    function handleDragEnter(event: React.DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(true);
    }

    function handleDragLeave(event: React.DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
    }

    function handleDragOver(event: React.DragEvent) {
        event.preventDefault();
        event.stopPropagation();
    }

    function handleDrop(event: React.DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);

        const droppedFile = event.dataTransfer.files[0];
        if(droppedFile) {
            setFile(droppedFile);
            setPreviewUrl(URL.createObjectURL(droppedFile));
            setError(null);
        }
    }

    // Upload handler
    function handleUpload() {
        if(file) {
            uploadMutation.mutate(file);
        }
    }

    // Cleanup preview URL when dialog closes
    React.useEffect(
        function () {
            if(!open && previewUrl) {
                URL.revokeObjectURL(previewUrl);
                setPreviewUrl(null);
                setFile(null);
                setError(null);
            }
        },
        [open, previewUrl],
    );

    // Render the component
    return (
        <Dialog
            accessibilityTitle="Upload Artwork"
            accessibilityDescription="Upload an image to display on your Frame TV"
            open={open}
            onOpenChange={setOpen}
            trigger={
                <Button variant="A" className="bg-blue-500 text-white hover:bg-blue-600" icon={ImageIcon}>
                    Upload Artwork
                </Button>
            }
            header="Upload Artwork"
            body={
                <div className="grid gap-6">
                    <div className="flex flex-col gap-2">
                        <p className="text-sm content--4">
                            Select or drag and drop an image to upload to your Frame TV.
                        </p>
                    </div>

                    {/* Upload Zone */}
                    <div
                        ref={dropZoneReference}
                        className={`relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
                            isDragging
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-300 hover:border-blue-500 hover:bg-gray-50'
                        }`}
                        onClick={() => fileInputReference.current?.click()}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                    >
                        {/* Preview Image */}
                        {previewUrl ? (
                            <div className="relative aspect-video w-full max-w-[300px]">
                                <Image
                                    src={previewUrl}
                                    alt="Upload preview"
                                    fill
                                    className="rounded-sm object-contain"
                                />
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-2 p-4 text-center">
                                <ImageIcon className="size-8 text-gray-400" />
                                <p className="text-sm font-medium">Drag and drop an image, or click to browse</p>
                                <p className="text-xs text-gray-500">JPG or PNG, up to 20MB</p>
                            </div>
                        )}

                        {/* Hidden File Input */}
                        <input
                            ref={fileInputReference}
                            type="file"
                            className="hidden"
                            accept="image/jpeg,image/png"
                            onChange={handleFileSelect}
                        />
                    </div>

                    {/* Error Message */}
                    {error && <p className="text-sm text-red-500">{error}</p>}

                    {/* Upload Progress */}
                    {uploadMutation.isPending && (
                        <div className="flex flex-col gap-2">
                            <p className="text-xs text-gray-500">Uploading artwork...</p>
                        </div>
                    )}
                </div>
            }
            footer={
                <div className="flex justify-end gap-2">
                    <Button variant="A" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="A"
                        className="bg-blue-500 text-white hover:bg-blue-600"
                        onClick={handleUpload}
                        disabled={!file || uploadMutation.isPending}
                    >
                        {uploadMutation.isPending ? 'Uploading...' : 'Upload'}
                    </Button>
                </div>
            }
        />
    );
}
