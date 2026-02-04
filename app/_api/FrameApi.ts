// Dependencies - Node
import net from 'net';
import tls from 'tls';

// Dependencies - Types
import { FrameSettings } from '@project/app/_types/Types';
import {
    FrameAuthorizationStatus,
    ArtModeArtwork,
    FrameMetadata,
    FrameSupportedFeatures,
    ArtModeSettings,
    FrameWebSocketMessage,
    MatteOption,
    ContentListResponse,
    UploadOptions,
    ArtModeCurrentArtwork,
} from '@project/app/_types/FrameTypes';

// Dependencies - API
import { FrameWebSocketConnection } from '@project/app/_api/FrameWebSocketConnection';

// Dependencies - Cache
import { ArtworkCache } from '@project/app/_api/ArtworkCache';

// Singleton - FrameApi
// Use a global variable to store the instance
declare global {
    // Extend globalThis interface instead of using a standalone declaration
    interface Window {
        frameApiSingleton: FrameApi | undefined;
    }
}
// Ensure global exists
const g = global as typeof globalThis & {
    frameApiSingleton: FrameApi | undefined;
};
export function getFrameApiSingleton(frameSettings?: FrameSettings) {
    // If the singleton doesn't exist, create a new instance
    if(!g.frameApiSingleton) {
        // Merge settings with defaults
        const frameApiSettings = {
            ipAddress: process.env.FRAME_TV_IP_ADDRESS || '10.10.17.1',
            port: Number(process.env.FRAME_TV_PORT) || 8001,
            ...frameSettings,
        };

        // Create a new FrameApi instance
        g.frameApiSingleton = new FrameApi(frameApiSettings);

        // Connect the websocket
        g.frameApiSingleton.connect();
    }

    // Return the singleton instance
    return g.frameApiSingleton;
}

// Class - FrameApi
// This class communicates directly with the Samsung Frame TV over the local network
/* eslint-disable structure/network-service-rule */
export class FrameApi {
    frameWebSocketConnection: FrameWebSocketConnection;
    sslContext: tls.SecureContext | null = null;
    pendingRequests = new Map<
        string,
        {
            resolve: (value: unknown) => void;
            reject: (error: Error) => void;
            timeout: NodeJS.Timeout;
            expectedEvent: string;
        }
    >();
    frameAuthorizationStatus: FrameAuthorizationStatus = 'Unauthorized';
    private thumbnailQueue: { contentId: string; resolve: (data: Buffer) => void; reject: (error: Error) => void }[] =
        [];
    private cachedVersionNumber: number | null = null;
    private readonly MAX_CONCURRENT_THUMBNAILS = 3;
    private processingThumbnails: Set<string> = new Set();
    artworkCache: ArtworkCache;
    currentlyDisplayedArtworkContentId: string | null = null;

    constructor(frameSettings: FrameSettings) {
        console.log('FrameApi created with settings:', frameSettings);

        // Initialize ArtworkCache
        this.artworkCache = new ArtworkCache();

        // Initialize FrameWebSocketConnection
        this.frameWebSocketConnection = new FrameWebSocketConnection(frameSettings);

        // Setup message handling
        this.setupMessageHandling();
    }

    // Function to connect the websocket
    async connect(): Promise<void> {
        await this.frameWebSocketConnection.connect();
    }

    // Function to disconnect the websocket
    async disconnect(): Promise<void> {
        await this.frameWebSocketConnection.disconnect();
    }

    // Function to setup message handling
    setupMessageHandling() {
        this.frameWebSocketConnection.on('message', (message: FrameWebSocketMessage) => {
            console.log('Raw message:', message);

            // If the message is a service message
            if(message.event === 'd2d_service_message') {
                try {
                    // Parse the service data
                    const serviceData = JSON.parse(message.data as string);
                    console.log('Service data:', serviceData);

                    // Listen for image_selected events
                    if(serviceData.event === 'image_selected') {
                        // console.log('Updating currently displayed artwork to:', serviceData.content_id);

                        // Update in-memory state
                        this.currentlyDisplayedArtworkContentId = serviceData.content_id;
                    }

                    // Extract request ID from the nested request_id
                    let requestId = '';
                    try {
                        const requestData = JSON.parse(serviceData.request_id);
                        requestId = requestData.id;
                    } catch {
                        requestId = serviceData.request_id;
                    }

                    // Find the pending request and resolve it
                    const pending = this.pendingRequests.get(requestId);
                    if(pending) {
                        // For thumbnail requests, we want the entire service data
                        if(serviceData.conn_info || serviceData.event === 'get_thumbnail') {
                            pending.resolve(serviceData);
                        }
                        // For other requests
                        else {
                            // Try to parse the nested data
                            try {
                                if(serviceData.data) {
                                    pending.resolve(JSON.parse(serviceData.data));
                                }
                                else {
                                    pending.resolve(serviceData);
                                }
                            } catch {
                                pending.resolve(serviceData);
                            }
                        }

                        // Clear the timeout and delete the request
                        clearTimeout(pending.timeout);
                        this.pendingRequests.delete(requestId);
                    }
                }
                catch(error) {
                    console.error('Error processing service message:', error);
                }
            }
        });
    }

    // Function to send an art request
    async sendArtModeRequest(
        request: Record<string, unknown>,
        expectedEvent: string = 'art_app_request',
    ): Promise<unknown> {
        // If a request ID is provided, use it, otherwise generate a new one
        const requestId = (request.request_id as string) || crypto.randomUUID();

        // Construct the command
        const command = {
            method: 'ms.channel.emit',
            params: {
                event: 'art_app_request',
                to: 'host',
                data: JSON.stringify({
                    ...request,
                    id: requestId,
                }),
            },
        };

        // Return a promise that resolves when the expected event is received
        return new Promise((resolve, reject) => {
            // Set a timeout for the request
            const timeout = setTimeout(() => {
                // After 30 seconds, reject the request
                this.pendingRequests.delete(requestId);
                reject(new Error('TV request timed out'));
            }, 30000);

            // Store the request in the pending requests map
            this.pendingRequests.set(requestId, {
                resolve,
                reject,
                timeout,
                expectedEvent,
            });

            // Send the command
            // console.log('Sending art request:', JSON.stringify(command, null, 4));
            this.frameWebSocketConnection.sendCommand(command);
        });
    }

    // Function to get frame metadata
    async getFrameMetadata(): Promise<FrameMetadata> {
        const frameMetadataRequestResponse = await fetch(
            `http://${this.frameWebSocketConnection.frameSettings.ipAddress}:8001/api/v2/`,
            {
                method: 'GET',
            },
        );

        const frameMetadata = (await frameMetadataRequestResponse.json()) as FrameMetadata;

        return frameMetadata;
    }

    // Function to check if art mode is supported
    async isArtModeSupported(): Promise<boolean> {
        try {
            // Request frame metadata
            const frameMetadataRequestResponse = await fetch(
                `http://${this.frameWebSocketConnection.frameSettings.ipAddress}:8001/api/v2/`,
                {
                    method: 'GET',
                },
            );

            // Parse the metadata
            const frameMetadata = (await frameMetadataRequestResponse.json()) as FrameMetadata;
            console.log('data', frameMetadata);

            // Parse the isSupport string to get detailed features
            const supportFeatures = JSON.parse(frameMetadata.isSupport) as FrameSupportedFeatures;
            return supportFeatures.FrameTVSupport === 'true';
        }
        catch(error) {
            console.error('Error checking if art mode is supported:', error);
            return false;
        }
    }

    // Function to check if art mode is enabled
    async isArtModeEnabled(): Promise<boolean> {
        const response = (await this.sendArtModeRequest({
            request: 'get_artmode_status',
        })) as { value: string };

        return response.value === 'on';
    }

    // Function to set art mode status
    async setArtModeStatus(enabled: boolean): Promise<void> {
        await this.sendArtModeRequest({
            request: 'set_artmode_status',
            value: enabled ? 'on' : 'off',
        });
    }

    // Function to get the art mode version
    async getArtModeVersion(): Promise<string> {
        const response = (await this.sendArtModeRequest({
            request: 'api_version',
        })) as { version: string };

        return response.version;
    }

    // Function to get the art mode settings
    async getArtModeSettings(): Promise<ArtModeSettings | null> {
        const response = (await this.sendArtModeRequest({
            request: 'get_artmode_settings',
        })) as ArtModeSettings;

        return response;
    }

    // Function to get the current artwork
    async getCurrentArtwork(): Promise<ArtModeCurrentArtwork> {
        const response = (await this.sendArtModeRequest({
            request: 'get_current_artwork',
        })) as ArtModeCurrentArtwork;

        return response;
    }

    // Function to get the available artwork
    async getAvailableArtwork(categoryId?: string): Promise<ArtModeArtwork[]> {
        console.log('Requesting artwork list with category:', categoryId);

        const response = (await this.sendArtModeRequest({
            request: 'get_content_list',
            category: categoryId,
        })) as ContentListResponse;

        // Parse the content list JSON
        const availableArtwork = JSON.parse(response.content_list);

        // Ensure it's an array
        if(!Array.isArray(availableArtwork)) {
            throw new Error('Invalid artwork list response');
        }

        // Ensure each artwork has the required properties and correct types
        const processedArtwork = availableArtwork.map((art) => ({
            content_id: String(art.content_id || ''),
            category_id: String(art.category_id || ''),
            matte_id: String(art.matte_id || ''),
            portrait_matte_id: String(art.portrait_matte_id || ''),
            width: Number(art.width || 0),
            height: Number(art.height || 0),
            slideshow: String(art.slideshow || 'false'),
            image_date: String(art.image_date || ''),
            content_type: String(art.content_type || ''),
        }));

        // Filter by category if specified
        if(categoryId) {
            return processedArtwork.filter((art) => art.category_id === categoryId);
        }

        return processedArtwork;
    }

    // Function to set artwork favorite status
    async setArtworkFavoriteStatus(contentId: string, status: boolean): Promise<void> {
        // Send the request
        await this.sendArtModeRequest({
            request: 'change_favorite',
            content_id: contentId,
            status: status ? 'on' : 'off',
        });
    }

    // Function to get the matte list
    async getMatteList(includeColors = false): Promise<MatteOption[] | [MatteOption[], MatteOption[]]> {
        // Send the request
        const response = (await this.sendArtModeRequest({
            request: 'get_matte_list',
        })) as { matte_type_list: string; matte_color_list?: string };

        // Parse the matte types
        const matteTypes = JSON.parse(response.matte_type_list);

        // Return the matte types and colors if requested
        if(includeColors && response.matte_color_list) {
            const matteColors = JSON.parse(response.matte_color_list);
            return [matteTypes, matteColors];
        }

        return matteTypes;
    }

    // Function to display artwork
    async displayArtwork(contentId: string, show = true): Promise<void> {
        await this.sendArtModeRequest({
            request: 'select_image',
            content_id: contentId,
            show,
        });
    }

    // Function to get the art mode thumbnail
    async getArtworkThumbnail(contentId: string): Promise<Buffer> {
        return new Promise((resolve, reject) => {
            this.thumbnailQueue.push({ contentId, resolve, reject });
            this.processThumbnailQueue();
        });
    }

    // Function to get artwork thumbnail list
    async getArtworkThumbnailList(contentIds: string | string[]): Promise<Record<string, Buffer>> {
        // Ensure contentIds is always an array
        const contentIdArray = Array.isArray(contentIds) ? contentIds : [contentIds];

        // Send the request
        const artworkThumbnailListRequestResponse = (await this.sendArtModeRequest({
            request: 'get_thumbnail_list',
            content_id_list: contentIdArray.map((id) => ({ content_id: id })),
            conn_info: {
                d2d_mode: 'socket',
                connection_id: Math.floor(Math.random() * 4294967295),
                id: crypto.randomUUID(),
            },
        })) as {
            event?: 'error';
            error_code?: string;
            conn_info: string;
        };

        // Check for error response
        if(artworkThumbnailListRequestResponse.event === 'error') {
            throw new Error(
                `Thumbnail request failed with error code ${artworkThumbnailListRequestResponse.error_code}`,
            );
        }

        // Parse the nested connection info structure
        const parsedConnectionInformation = JSON.parse(artworkThumbnailListRequestResponse.conn_info);
        const connectionInformation = {
            ip: parsedConnectionInformation.ip,
            port: parseInt(parsedConnectionInformation.port),
            key: parsedConnectionInformation.key,
            secured: parsedConnectionInformation.secured,
        };
        console.log('Connection information:', connectionInformation);

        // Create a dictionary to store thumbnail data
        const artworkThumbnails: Record<string, Buffer> = {};

        // Return a promise that resolves when all thumbnails are received
        return new Promise((resolve, reject) => {
            // Create a socket connection
            let socket: net.Socket | tls.TLSSocket;

            try {
                // If the connection is secured, create a TLS socket
                if(connectionInformation.secured) {
                    // Create SSL socket
                    socket = tls.connect({
                        host: connectionInformation.ip,
                        port: connectionInformation.port,
                        rejectUnauthorized: false,
                        secureContext: this.createSslContext(),
                    });
                }
                // Otherwise, create a regular socket
                else {
                    socket = new net.Socket();
                    socket.connect(connectionInformation.port, connectionInformation.ip);
                }

                // When the socket connects
                socket.on('connect', async () => {
                    try {
                        // Send the request for thumbnails
                        let currentArtworkThumbnail = -1;
                        let totalArtworkThumbnails = 1;

                        // Read thumbnails until all are received
                        while(currentArtworkThumbnail + 1 < totalArtworkThumbnails) {
                            // Read the header
                            const headerLengthBuffer = await this.readExactBytes(socket, 4);
                            const headerLength = headerLengthBuffer.readUInt32BE(0);
                            const headerBuffer = await this.readExactBytes(socket, headerLength);
                            const header = JSON.parse(headerBuffer.toString());
                            console.log('Thumbnail Header:', header);

                            const artworkThumbnailDataLength = parseInt(header.fileLength);
                            currentArtworkThumbnail = parseInt(header.num);
                            totalArtworkThumbnails = parseInt(header.total);
                            const fileName = `${header.fileID}.${header.fileType}`;

                            console.log('Thumbnail Reading data, length:', artworkThumbnailDataLength);
                            const artworkThumbnailData = await this.readExactBytes(socket, artworkThumbnailDataLength);
                            artworkThumbnails[fileName] = artworkThumbnailData;
                        }

                        // Close the socket
                        socket.end();

                        // Resolve the promise with the thumbnails
                        resolve(artworkThumbnails);
                    }
                    catch(error) {
                        console.error('[Thumbnail] Error processing data:', error);
                        socket.end();
                        reject(error);
                    }
                });

                // When an error occurs
                socket.on('error', function (error) {
                    console.error('[Thumbnail] Socket error:', error);
                    reject(error);
                });
            }
            catch(error) {
                console.error('[Thumbnail] Error creating socket:', error);
                reject(error);
            }
        });
    }

    // Function to get artwork thumbnail list (legacy)
    private async getArtworkThumbnailListLegacy(
        contentId: string | string[],
    ): Promise<Record<string, Buffer> | Buffer> {
        // Ensure contentId is always an array
        const contentIdList = Array.isArray(contentId) ? contentId : [contentId];

        // Create a dictionary to store thumbnail data
        const artworkThumbnails: Record<string, Buffer> = {};

        // Loop through each content ID
        for(const id of contentIdList) {
            // Send the request
            const data = (await this.sendArtModeRequest({
                request: 'get_thumbnail',
                content_id: id,
                conn_info: {
                    d2d_mode: 'socket',
                    connection_id: Math.floor(Math.random() * 4294967295),
                    id: crypto.randomUUID(),
                },
            })) as { conn_info: string };

            // Parse the connection information
            const connectionInformation = JSON.parse(data.conn_info);

            // Create a socket connection
            const socket = new net.Socket();

            // Wait for the thumbnail data
            // eslint-disable-next-line structure/arrow-function-style-rule -- using this in nested callback
            await new Promise<void>((resolve, reject) => {
                // Connect to the socket
                socket.connect(parseInt(connectionInformation.port), connectionInformation.ip, async () => {
                    try {
                        const headerLengthBuffer = await this.readExactBytes(socket, 4);
                        const headerLength = headerLengthBuffer.readUInt32BE(0);
                        const headerBuffer = await this.readExactBytes(socket, headerLength);
                        const header = JSON.parse(headerBuffer.toString());

                        const thumbnailDataLength = parseInt(header.fileLength);
                        const thumbnailData = await this.readExactBytes(socket, thumbnailDataLength);
                        const fileName = `${header.fileID}.${header.fileType}`;
                        artworkThumbnails[fileName] = thumbnailData;

                        // Close the socket
                        socket.end();
                        resolve();
                    }
                    catch(error) {
                        socket.end();
                        reject(error);
                    }
                });

                // Handle errors
                socket.on('error', reject);
            });
        }

        return artworkThumbnails;
    }

    // Function to read exact bytes from a socket
    readExactBytes(socket: net.Socket, numberOfBytes: number): Promise<Buffer> {
        return new Promise(function (resolve, reject) {
            // Create an array to store chunks
            const chunks: Buffer[] = [];

            // Initialize the received length
            let receivedLength = 0;

            // Handle data events
            const handleData = function (chunk: Buffer) {
                // Add the chunk to the array
                chunks.push(chunk);
                receivedLength += chunk.length;

                // If we have received all the data, resolve the promise
                if(receivedLength >= numberOfBytes) {
                    // Remove the data handler as we've got what we need
                    socket.removeListener('data', handleData);

                    // Combine all chunks and slice to exact size needed
                    const concatenatedBuffer = Buffer.concat(chunks);
                    const result = Buffer.from(concatenatedBuffer.subarray(0, numberOfBytes));

                    // If we received extra data, put it back in the socket's buffer
                    if(receivedLength > numberOfBytes) {
                        const excess = Buffer.from(concatenatedBuffer.subarray(numberOfBytes));
                        socket.unshift(excess);
                    }

                    // Resolve the promise with the result
                    resolve(result);
                }
            };

            // Add the data handler
            socket.on('data', handleData);

            // Handle errors
            socket.on('error', reject);

            // Handle end event
            socket.on('end', function () {
                if(receivedLength < numberOfBytes) {
                    reject(new Error(`Connection closed before receiving ${numberOfBytes} bytes`));
                }
            });
        });
    }

    // Function to create SSL context
    createSslContext(): tls.SecureContext {
        if(!this.sslContext) {
            this.sslContext = tls.createSecureContext({
                // rejectUnauthorized: false, // TV uses self-signed certificate
            });
        }
        return this.sslContext;
    }

    // Function to upload artwork
    async uploadArtwork(fileData: ArrayBuffer, options: UploadOptions = {}): Promise<string> {
        console.log('[Upload] Starting upload process with options:', options);
        console.log('[Upload] File size:', fileData.byteLength, 'bytes');

        // Set default options
        const { fileType = 'jpg', date = new Date().toISOString().replace('T', ' ').split('.')[0] } = options;

        // Generate single UUID for both request_id and id
        const uuid = crypto.randomUUID();
        console.log('[Upload] Using UUID for both request_id and id:', uuid);

        const response = (await this.sendArtModeRequest(
            {
                id: uuid, // Same UUID
                request: 'send_image',
                file_type: 'jpg',
                request_id: uuid,
                conn_info: {
                    d2d_mode: 'socket',
                    connection_id: Math.floor(Math.random() * 4294967295),
                    id: uuid, // Same UUID
                },
                image_date: date,
                matte_id: options.matteId || 'none',
                portrait_matte_id: options.portraitMatteId || 'none',
                file_size: fileData.byteLength,
            },
            'd2d_service_message',
        )) as {
            // Changed to expect d2d_service_message
            event?: 'error';
            error_code?: string;
            conn_info: string;
        };

        // Parse the connection details
        const connectionInfo = JSON.parse(response.conn_info);
        const contentInfo = JSON.parse(connectionInfo.contentInfo);
        console.log('[Upload] Parsed connection info:', connectionInfo);
        console.log('[Upload] Parsed content info:', contentInfo);
        console.log('[Upload] Using SSL:', Boolean(connectionInfo.secured));

        // Create socket based on secured flag
        const useSSL = Boolean(connectionInfo.secured);
        let socket: net.Socket | tls.TLSSocket;

        // Return a promise that resolves with the content ID
        return new Promise((resolve, reject) => {
            try {
                console.log('[Upload] Creating socket connection...');
                // Create appropriate socket type
                if(useSSL) {
                    console.log('[Upload] Using TLS socket');
                    socket = tls.connect({
                        host: connectionInfo.ip,
                        port: parseInt(connectionInfo.port),
                        rejectUnauthorized: false,
                        secureContext: this.createSslContext(),
                    });
                }
                else {
                    console.log('[Upload] Using regular socket');
                    socket = new net.Socket();
                    socket.connect(parseInt(connectionInfo.port), connectionInfo.ip);
                }

                // Handle connection
                socket.on('connect', () => {
                    console.log('[Upload] Socket connected successfully');
                    try {
                        // Prepare header matching Python implementation
                        const header = JSON.stringify({
                            num: 0,
                            total: 1,
                            fileLength: fileData.byteLength,
                            fileName: 'dummy',
                            fileType: fileType,
                            secKey: connectionInfo.key,
                            version: '0.0.1',
                        });
                        console.log('[Upload] Prepared header:', header);

                        // Send header length (4 bytes)
                        const headerLengthBuffer = Buffer.alloc(4);
                        headerLengthBuffer.writeUInt32BE(header.length);
                        socket.write(headerLengthBuffer.toString());
                        console.log('[Upload] Sent header length:', header.length);

                        // Send header
                        socket.write(header);
                        console.log('[Upload] Sent header');

                        // Send file data
                        console.log('[Upload] Starting file data transfer...');
                        socket.write(Buffer.from(fileData));
                        console.log('[Upload] File data sent, waiting for confirmation...');

                        socket.on('drain', function () {
                            console.log('[Upload] Socket drained');
                            socket.end();
                        });

                        // Python code
                        // writer.write(len(header).to_bytes(4, "big"))
                        // writer.write(header.encode("ascii"))
                        // writer.write(file)
                        // await writer.drain()
                        // writer.close()

                        // Set up listener for upload confirmation
                        // const confirmationTimeout = setTimeout(() => {
                        //     console.log('[Upload] Confirmation timeout reached after 60 seconds');
                        //     this.frameWebSocketConnection.removeListener('image_added', handleImageAdded);
                        //     socket.end();
                        //     reject(new Error('Upload confirmation timed out'));
                        // }, 5000);

                        // Handle service message
                        const handleServiceMessage = (message: FrameWebSocketMessage) => {
                            if(message.event === 'd2d_service_message') {
                                try {
                                    const data = JSON.parse(message.data as string);
                                    console.log('[Upload] Received service message:', data);

                                    if(data.event === 'send_image' || data.event === 'image_added') {
                                        console.log('[Upload] Got confirmation message:', data);
                                        this.frameWebSocketConnection.removeListener('message', handleServiceMessage);
                                        // clearTimeout(confirmationTimeout);
                                        socket.end();
                                        resolve(data.content_id);
                                    }
                                }
                                catch(error) {
                                    console.error('[Upload] Error parsing service message:', error);
                                }
                            }
                        };

                        // Listen for service messages instead of specific event
                        this.frameWebSocketConnection.on('message', handleServiceMessage);

                        // Rest of the upload code...
                    }
                    catch(error) {
                        console.error('[Upload] Error during upload process:', error);
                        socket.end();
                        reject(error);
                    }
                });

                // Handle socket errors
                socket.on('error', function (error) {
                    console.error('[Upload] Socket error:', error);
                    reject(new Error(`Socket upload failed: ${error.message}`));
                });

                // Handle socket closure
                socket.on('close', function () {
                    console.log('[Upload] Socket closed');
                });

                // Handle socket timeout
                socket.on('timeout', function () {
                    console.log('[Upload] Socket timeout');
                    socket.end();
                });

                // Handle socket end
                socket.on('end', function () {
                    console.log('[Upload] Socket ended by remote host');
                });
            }
            catch(error) {
                console.error('[Upload] Error in upload setup:', error);
                reject(error);
            }
        });
    }

    // Function to delete artworks
    async deleteArtworks(contentIds: string[]): Promise<void> {
        // Convert content IDs to content_id objects
        const contentIdList = contentIds.map((id) => ({ content_id: id }));

        // Send the request
        await this.sendArtModeRequest({
            request: 'delete_image_list',
            content_id_list: contentIdList,
        });
    }

    // Function to process thumbnail queue
    private async processThumbnailQueue() {
        if(this.thumbnailQueue.length === 0) return;

        // Process up to MAX_CONCURRENT_THUMBNAILS
        while(this.processingThumbnails.size < this.MAX_CONCURRENT_THUMBNAILS && this.thumbnailQueue.length > 0) {
            const currentRequest = this.thumbnailQueue[0];
            if(!currentRequest) break;

            // Skip if already processing this contentId
            if(this.processingThumbnails.has(currentRequest.contentId)) {
                this.thumbnailQueue.shift();
                continue;
            }

            this.processingThumbnails.add(currentRequest.contentId);
            this.thumbnailQueue.shift();

            // Process the request asynchronously
            this.processThumbRequest(currentRequest).finally(() => {
                this.processingThumbnails.delete(currentRequest.contentId);
                this.processThumbnailQueue(); // Process next batch
            });
        }
    }

    // New helper method to process individual thumbnail requests
    private async processThumbRequest(request: {
        contentId: string;
        resolve: (data: Buffer) => void;
        reject: (error: Error) => void;
    }) {
        try {
            const thumbnail = await this.getArtworkThumbnailInternal(request.contentId);
            request.resolve(thumbnail);
        }
        catch(error) {
            request.reject(error as Error);
        }
    }

    // Function to get artwork thumbnail internal
    async getArtworkThumbnailInternal(contentId: string, retryCount = 0): Promise<Buffer> {
        try {
            // Get cached version number
            const versionNum = await this.getArtModeVersionNumber();

            let thumbnailData: Buffer;

            if(versionNum < 4000) {
                const thumbs = await this.getArtworkThumbnailListLegacy(contentId);
                thumbnailData = Object.values(thumbs)[0] as Buffer;
            }
            else {
                const thumbs = await this.getArtworkThumbnailList([contentId]);
                thumbnailData = Object.values(thumbs)[0] as Buffer;
            }

            console.log('[Thumbnail] Retrieved thumbnail data length:', thumbnailData.length);
            return thumbnailData;
        }
        catch(error) {
            // If it's a network error and we haven't retried yet, wait and retry once
            if(error instanceof Error && error.message.includes('network socket disconnected') && retryCount === 0) {
                console.log('[Thumbnail] Network error, retrying after 1 second...');
                await new Promise((resolve) => setTimeout(resolve, 1000));
                return this.getArtworkThumbnailInternal(contentId, retryCount + 1);
            }

            console.error('[Thumbnail] Failed to get thumbnail:', error);
            throw error;
        }
    }

    // Function to get the art mode version number
    private async getArtModeVersionNumber(): Promise<number> {
        // Use cached version if available
        if(this.cachedVersionNumber !== null) {
            return this.cachedVersionNumber;
        }

        // Get and cache the version
        const version = await this.getArtModeVersion();
        this.cachedVersionNumber = parseInt(version.toString().replaceAll('.', ''));

        return this.cachedVersionNumber;
    }
}
