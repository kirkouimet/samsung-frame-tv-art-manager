export interface FrameMetadata {
    id: string;
    isSupport: string;
    name: string;
    remote: string;
    type: string;
    uri: string;
    version: string;
    device: {
        EdgeBlendingSupport: string;
        EdgeBlendingSupportGroup: string;
        FrameTVSupport: string;
        GamePadSupport: string;
        ImeSyncedSupport: string;
        Language: string;
        OS: string;
        PowerState: string;
        TokenAuthSupport: string;
        VoiceSupport: string;
        WallScreenRatio: string;
        WallService: string;
        countryCode: string;
        description: string;
        developerIP: string;
        developerMode: string;
        duid: string;
        firmwareVersion: string;
        id: string;
        ip: string;
        model: string;
        modelName: string;
        name: string;
        networkType: string;
        resolution: string;
        smartHubAgreement: string;
        type: string;
        udn: string;
        wifiMac: string;
    };
}

export interface FrameSupportedFeatures {
    DMP_DRM_PLAYREADY: string;
    DMP_DRM_WIDEVINE: string;
    DMP_available: string;
    EDEN_available: string;
    FrameTVSupport: string;
    ImeSyncedSupport: string;
    TokenAuthSupport: string;
    remote_available: string;
    remote_fourDirections: string;
    remote_touchPad: string;
    remote_voiceControl: string;
}

export interface ArtModeSetting {
    item: string;
    value: string;
    min?: string;
    max?: string;
    valid_values?: string;
}

export interface BrightnessArtModeSetting extends ArtModeSetting {
    item: 'brightness';
    min: string;
    max: string;
}

export interface ColorTemperatureArtModeSetting extends ArtModeSetting {
    item: 'color_temperature';
    min: string;
    max: string;
}

export interface MotionSensitivityArtModeSetting extends ArtModeSetting {
    item: 'motion_sensitivity';
    min: string;
    max: string;
}

export interface MotionTimerArtModeSetting extends ArtModeSetting {
    item: 'motion_timer';
    value: 'off' | '5' | '15' | '30' | '60' | '120' | '240';
    valid_values: string;
}

export interface BrightnessSensorArtModeSetting extends ArtModeSetting {
    item: 'brightness_sensor_setting';
    value: 'on' | 'off';
}

export type ArtModeSettings = (
    | BrightnessArtModeSetting
    | ColorTemperatureArtModeSetting
    | MotionSensitivityArtModeSetting
    | MotionTimerArtModeSetting
    | BrightnessSensorArtModeSetting
)[];

export interface FrameWebSocketMessage {
    data: string | Record<string, unknown>;
    event: string;
    from?: string;
}

export interface FrameServiceMessage {
    event: string;
    request_id: string;
    data: string;
}

export interface FrameArtModeResponse {
    event: 'd2d_service_message';
    data: string; // JSON string containing the actual response
    from: string;
}

export interface FrameErrorResponse {
    data: {
        message: string;
    };
    event: 'ms.error';
}

export interface FrameConnectResponse {
    data: {
        clients: unknown[];
        id: string;
    };
    event: 'ms.channel.connect';
}

export interface FrameReadyResponse {
    data: Record<string, never>;
    event: 'ms.channel.ready';
}

export interface UpdateArtModeSettingRequest {
    setting: keyof ArtModeSettings;
    value: string;
}

export interface UpdateArtModeSettingResponse {
    success: boolean;
    error?: string;
}

export interface ArtModeArtwork {
    content_id: string;
    category_id: string;
    matte_id: string;
    portrait_matte_id: string;
    width: number;
    height: number;
    slideshow: string;
    image_date: string;
    content_type: string;
}

export interface MatteOption {
    matte_type: string;
    color?: string;
}

export interface ArtModeCurrentArtwork {
    content_id: string;
    category_id: string;
    matte_id: string;
    portrait_matte_id: string;
    content_type: string;
    is_shown: string; // Add this field to match the TV's response
}

export interface ArtworkResponse {
    event: 'get_current_artwork';
    request_id: string;
    content_id: string;
    matte_id: string;
    portrait_matte_id: string;
    category_id: string;
    content_type: string;
}

export type FrameAuthorizationStatus = 'authorized' | 'pending' | 'Unauthorized';

export interface FrameAuthorizationError {
    data: {
        message: 'No Authorized';
    };
    event: 'ms.error';
}

export interface ContentListResponse {
    event: 'get_content_list';
    request_id: string;
    content_list: string; // This is a JSON string we need to parse
}

export interface DownloadResponse {
    conn_info: {
        ip: string;
        port: number;
        key?: string;
        secured?: boolean;
    };
}

export interface ImageHeader {
    num: number;
    total: number;
    fileLength: number;
    fileID: string;
    fileType: string;
}

export interface UploadOptions {
    matteId?: 'shadowbox_polar' | 'none';
    portraitMatteId?: 'shadowbox_polar' | 'none';
    fileType?: 'jpg' | 'jpeg' | 'png';
    date?: string;
}

export interface SlideshowSettings {
    duration: number;
    type: 'sequential' | 'random';
    categoryId: string;
}
