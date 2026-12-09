export declare class AssetAudioTable {
    assetId: string;
    bitrate: number;
    index: number;
    profile: number | null;
    codecName: string;
}
export declare class AssetVideoTable {
    assetId: string;
    bitrate: number;
    frameCount: number;
    timeBase: number;
    index: number;
    profile: number | null;
    level: number | null;
    colorPrimaries: number;
    colorTransfer: number;
    colorMatrix: number;
    dvProfile: number | null;
    dvLevel: number | null;
    dvBlSignalCompatibilityId: number | null;
    codecName: string;
    formatName: string;
    formatLongName: string;
    pixelFormat: string;
}
export declare class AssetKeyframeTable {
    assetId: string;
    pts: number[];
    accDuration: number[];
    ownDuration: number[];
    totalDuration: number;
    packetCount: number;
    outputFrames: number;
}
