// Dependencies - Node
import { EventEmitter } from 'events';

// Dependencies - Third-party
import WebSocket from 'ws';

// Dependencies - Components
import { FrameMetadata } from '@project/app/_types/FrameTypes';
import { FrameSettings, FrameConnectionState } from '@project/app/_types/Types';

// Class - FrameWebSocketConnection
// This class communicates directly with the Samsung Frame TV over the local network
/* eslint-disable structure/network-service-rule */
export class FrameWebSocketConnection extends EventEmitter {
    frameSettings: FrameSettings;
    frameConnectionState: FrameConnectionState;
    webSocket: WebSocket | null = null;
    reconnectTimeout: NodeJS.Timeout | null = null;
    networkCheckTimeout: NodeJS.Timeout | null = null;

    constructor(frameSettings: FrameSettings) {
        // Initialize EventEmitter
        super();

        // Set initial state
        this.frameSettings = frameSettings;

        // Set the connection state
        this.frameConnectionState = {
            status: 'Disconnected',
            retryAttempt: 0,
        };
    }

    // Function to get the WebSocket URL
    getWebSocketUrl(): string {
        const endpoint = 'com.samsung.art-app';
        const name = encodeURIComponent(this.frameSettings.name || 'samsung-frame-tv-art-manager');
        const baseUrl = `ws://${this.frameSettings.ipAddress}:${this.frameSettings.port}/api/v2/channels/${endpoint}`;

        return `${baseUrl}?name=${name}`;
    }

    // Function to check if the TV is reachable on the network
    async isOnHomeNetwork(): Promise<boolean> {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000); // 2 second timeout

            const response = await fetch(`http://${this.frameSettings.ipAddress}:8001/api/v2/`, {
                signal: controller.signal,
            });

            clearTimeout(timeoutId);
            return response.ok;
        } catch {
            return false;
        }
    }

    // Function to connect to the Frame
    async connect(): Promise<void> {
        // Check if the WebSocket is already open
        if(this.webSocket?.readyState === WebSocket.OPEN) {
            return;
        }

        // Check if we're on the home network before attempting connection
        const onHomeNetwork = await this.isOnHomeNetwork();
        if(!onHomeNetwork) {
            console.log('Frame TV not reachable - not on home network');
            this.frameConnectionState = {
                ...this.frameConnectionState,
                status: 'Disconnected',
                errorMessage: 'TV not reachable - not on home network',
            };
            this.emit('notOnHomeNetwork', this.frameConnectionState);
            // Schedule a slower retry (5 minutes) when not on home network
            this.scheduleNetworkCheck();
            return;
        }

        // Update the connection state
        this.frameConnectionState = {
            ...this.frameConnectionState,
            status: 'Connecting',
            errorMessage: undefined,
        };

        // Return a Promise that resolves when the connection is established
        return new Promise((resolve, reject) => {
            try {
                console.log('Connecting to Frame at', this.frameSettings.ipAddress);

                // Create a new WebSocket connection
                this.webSocket = new WebSocket(this.getWebSocketUrl());

                // When the connection is opened
                this.webSocket.on('open', () => {
                    // console.log('WebSocket connection opened');
                    this.handleOpen();

                    // Resolve the Promise
                    resolve();
                });

                // When a message is received
                this.webSocket.on('message', (data: Buffer) => {
                    try {
                        const message = JSON.parse(data.toString());
                        // console.log('Received message:', message);

                        // Emit the message for other handlers
                        this.emit('message', message);
                    }
                    catch(error) {
                        console.error('Error processing message:', error);
                    }
                });

                // When the connection is closed
                this.webSocket.on('close', () => {
                    console.log('WebSocket connection closed');
                    this.handleClose();
                });

                // When an error occurs
                this.webSocket.on('error', (error: Error & { code?: string }) => {
                    // Ignore invalid close code errors from Samsung TV (it sends 1005 which is invalid)
                    if(error.code === 'WS_ERR_INVALID_CLOSE_CODE') {
                        console.log('Ignoring invalid close code from Samsung TV');
                        return;
                    }
                    console.error('WebSocket error:', error);
                    this.handleError(error);
                    reject(error);
                });
            }
            catch(error) {
                console.error('Connection error:', error);

                // Update the connection state
                this.frameConnectionState = {
                    ...this.frameConnectionState,
                    status: 'Error',
                    errorMessage: error instanceof Error ? error.message : 'Unknown error',
                };

                // Reject the Promise
                reject(error);
            }
        });
    }

    // Function to disconnect from the Frame
    async disconnect(): Promise<void> {
        // If there is a reconnect timeout, clear it
        if(this.reconnectTimeout) {
            clearTimeout(this.reconnectTimeout);
            this.reconnectTimeout = null;
        }

        // If there is a network check timeout, clear it
        if(this.networkCheckTimeout) {
            clearTimeout(this.networkCheckTimeout);
            this.networkCheckTimeout = null;
        }

        // Close the WebSocket connection
        if(this.webSocket) {
            this.webSocket.close();
            this.webSocket = null;
        }

        // Update the connection state
        this.frameConnectionState = {
            ...this.frameConnectionState,
            status: 'Disconnected',
        };
    }

    // Function to check if the WebSocket is connected
    isConnected(): boolean {
        return this.webSocket?.readyState === WebSocket.OPEN;
    }

    // Function to wait for the WebSocket to reconnect
    waitForConnection(timeoutMs: number = 15000): Promise<void> {
        return new Promise((resolve, reject) => {
            // If already connected, resolve immediately
            if(this.webSocket?.readyState === WebSocket.OPEN) {
                resolve();
                return;
            }

            console.log(`[WebSocket] Waiting up to ${timeoutMs / 1000}s for reconnection...`);

            const timeout = setTimeout(() => {
                this.removeListener('connected', onConnected);
                console.error('[WebSocket] Timed out waiting for reconnection');
                reject(new Error('WebSocket reconnection timed out'));
            }, timeoutMs);

            function onConnected() {
                clearTimeout(timeout);
                console.log('[WebSocket] Reconnected while waiting — resuming command');
                resolve();
            }

            this.once('connected', onConnected);

            // Kick off a reconnect attempt if one isn't already scheduled
            if(!this.reconnectTimeout) {
                console.log('[WebSocket] No reconnect scheduled — triggering immediate reconnect');
                this.connect().catch(function noop() {
                    // connect() failure is fine — scheduleReconnect will handle it
                });
            }
        });
    }

    // Function to send a command to the Frame
    async sendCommand(command: unknown): Promise<void> {
        // If the WebSocket is not connected, wait for reconnection
        if(!this.webSocket || this.webSocket.readyState !== WebSocket.OPEN) {
            console.log('[WebSocket] Socket not open — waiting for reconnection before sending command');
            await this.waitForConnection();
        }

        // Send the command as a JSON string
        const commandString = JSON.stringify(command);
        this.webSocket!.send(commandString);
    }

    // Function to handle the WebSocket connection opening
    handleOpen() {
        const retryCount = this.frameConnectionState.retryAttempt;
        console.log(`[WebSocket] Connected to Frame TV${retryCount > 0 ? ` (after ${retryCount} retries)` : ''}`);

        // Update the connection state
        this.frameConnectionState = {
            ...this.frameConnectionState,
            status: 'Connected',
            lastConnected: new Date(),
            retryAttempt: 0,
            errorMessage: undefined,
        };

        // Clear reconnect timeout
        if(this.reconnectTimeout) {
            clearTimeout(this.reconnectTimeout);
            this.reconnectTimeout = null;
        }

        // Emit a connected event
        this.emit('connected', this.frameConnectionState);

        // Fetch the Frame metadata
        fetch(`http://${this.frameSettings.ipAddress}:8001/api/v2/`)
            // Parse the response as JSON
            .then((response) => response.json())
            // Update the frame metadata
            .then((frameMetadata: unknown) => {
                this.frameConnectionState = {
                    ...this.frameConnectionState,
                    frameMetadata: frameMetadata as FrameMetadata,
                };

                // Emit frameMetadata event with updated state
                this.emit('frameMetadata', this.frameConnectionState);
            })
            .catch(function (error) {
                console.error('Error fetching device info:', error);
            });
    }

    // Function to handle the WebSocket connection closing
    handleClose() {
        console.log('[WebSocket] Connection closed — scheduling reconnect');

        // Update the connection state
        this.frameConnectionState = {
            ...this.frameConnectionState,
            status: 'Disconnected',
        };

        // Clear the WebSocket connection
        this.webSocket = null;

        // Emit a disconnected event
        this.emit('disconnected', this.frameConnectionState);

        // Schedule a reconnect
        this.scheduleReconnect();
    }

    // Function to handle WebSocket errors
    handleError(error: Error & { code?: string }) {
        // Ignore invalid close code errors from Samsung TV (it sends 1005 which is invalid)
        if(error.code === 'WS_ERR_INVALID_CLOSE_CODE') {
            console.log('[WebSocket] Ignoring invalid close code from Samsung TV (1005)');
            return;
        }

        console.error(`[WebSocket] Error: ${error.message}${error.code ? ` (code: ${error.code})` : ''}`);

        // Update the connection state
        this.frameConnectionState = {
            ...this.frameConnectionState,
            status: 'Error',
            errorMessage: error.message,
        };

        // Emit an error event
        this.emit('error', error);

        // Close the WebSocket connection
        this.webSocket?.close();
    }

    // Function to schedule a reconnect
    scheduleReconnect(): void {
        // Clear any existing reconnect timeout
        if(this.reconnectTimeout) {
            clearTimeout(this.reconnectTimeout);
        }

        // Calculate the backoff time
        const backoffInMilliseconds = Math.min(1000 * Math.pow(1.5, this.frameConnectionState.retryAttempt), 30000);

        // Update the retry attempt count
        this.frameConnectionState.retryAttempt += 1;

        console.log(
            `[WebSocket] Reconnect attempt ${this.frameConnectionState.retryAttempt} in ${(
                backoffInMilliseconds / 1000
            ).toFixed(1)}s`,
        );

        // Schedule a reconnect
        this.reconnectTimeout = setTimeout(() => {
            console.log(`[WebSocket] Attempting reconnect #${this.frameConnectionState.retryAttempt}...`);
            this.connect();
        }, backoffInMilliseconds);
    }

    // Function to schedule a network check (when not on home network)
    scheduleNetworkCheck(): void {
        // Clear any existing network check timeout
        if(this.networkCheckTimeout) {
            clearTimeout(this.networkCheckTimeout);
        }

        // Check again in 5 minutes
        const checkIntervalInMilliseconds = 5 * 60 * 1000;

        console.log('Scheduling network check in 5 minutes');

        this.networkCheckTimeout = setTimeout(() => {
            this.connect();
        }, checkIntervalInMilliseconds);
    }
}

// Export - Default
export default FrameWebSocketConnection;
