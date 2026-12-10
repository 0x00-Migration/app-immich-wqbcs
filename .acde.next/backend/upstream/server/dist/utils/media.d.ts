import { ConfigFFmpegDto } from "../dtos/config.dto.js";
import { TranscodeTarget, VideoCodec } from "../enum.js";
import type { AudioStreamInfo, BitrateDistribution, HlsCommandOptions, TranscodeCommand, VideoCodecSWConfig, VideoFormat, VideoInterfaces, VideoStreamInfo, VideoTuning } from "../types.js";
export declare const isVideoRotated: (videoStream: VideoStreamInfo) => boolean;
export declare const isVideoVertical: (videoStream: VideoStreamInfo) => boolean;
export declare const getOutputSize: (videoStream: VideoStreamInfo, targetRes: number) => {
    width: number;
    height: number;
};
export declare const getCodecString: (codec: VideoCodec, width: number, height: number, fps: number) => string;
export declare class BaseConfig implements VideoCodecSWConfig {
    protected config: ConfigFFmpegDto;
    protected tune: VideoTuning;
    readonly presets: string[];
    protected constructor(config: ConfigFFmpegDto, tune?: VideoTuning);
    static create(config: ConfigFFmpegDto, interfaces: VideoInterfaces, tune?: VideoTuning): VideoCodecSWConfig;
    private static getSWCodecConfig;
    private static getHWCodecConfig;
    getCommand(target: TranscodeTarget, video: VideoStreamInfo, audio?: AudioStreamInfo, format?: VideoFormat): TranscodeCommand;
    getHlsCommand(options: HlsCommandOptions, video: VideoStreamInfo, audio?: AudioStreamInfo): string[];
    getBaseInputOptions(videoStream: VideoStreamInfo, format?: VideoFormat): string[];
    getBaseOutputOptions(target: TranscodeTarget, videoStream: VideoStreamInfo, audioStream?: AudioStreamInfo): string[];
    getEncoderOptions(): string[];
    getFilterOptions(videoStream: VideoStreamInfo): string[];
    getPresetOptions(): string[];
    getBitrateOptions(): string[];
    getInputThreadOptions(): Array<string>;
    getOutputThreadOptions(): Array<string>;
    eligibleForTwoPass(): boolean;
    getBitrateDistribution(): BitrateDistribution;
    getTargetResolution(videoStream: VideoStreamInfo): number;
    shouldScale(videoStream: VideoStreamInfo): boolean;
    shouldToneMap(videoStream: VideoStreamInfo): boolean;
    getScaling(videoStream: VideoStreamInfo, mult?: number): string;
    isFrameVertical(videoStream: VideoStreamInfo): boolean;
    isBitrateConstrained(): boolean;
    getBitrateUnit(): string;
    getMaxBitrateValue(): number;
    getPresetIndex(): number;
    getColors(): {
        primaries: string;
        transfer: string;
        matrix: string;
    };
    getToneMapping(videoStream: VideoStreamInfo): string[];
    getAudioEncoder(): string;
    getVideoCodec(): string;
    getBFrames(): number;
    getRefs(): number;
    getGopSize(): number;
    useCQP(): boolean;
}
export declare class BaseHWConfig extends BaseConfig {
    protected config: ConfigFFmpegDto;
    protected interfaces: VideoInterfaces;
    protected device: string;
    constructor(config: ConfigFFmpegDto, interfaces: VideoInterfaces, tune?: VideoTuning);
    validateDevices(devices: string[]): string[];
    getDevice({ dri }: VideoInterfaces): string;
    getVideoCodec(): string;
    getGopSize(): number;
}
export declare class ThumbnailConfig extends BaseConfig {
    static create(config: ConfigFFmpegDto): VideoCodecSWConfig;
    getBaseInputOptions(videoStream: VideoStreamInfo, format?: VideoFormat): string[];
    getBaseOutputOptions(): string[];
    getFilterOptions(videoStream: VideoStreamInfo): string[];
    getPresetOptions(): never[];
    getBitrateOptions(): never[];
    eligibleForTwoPass(): boolean;
    getScaling(videoStream: VideoStreamInfo): string;
}
export declare class H264Config extends BaseConfig {
    getEncoderOptions(): string[];
}
export declare class HEVCConfig extends BaseConfig {
    getEncoderOptions(): string[];
}
export declare class VP9Config extends BaseConfig {
    getPresetOptions(): string[];
    getBitrateOptions(): string[];
    getEncoderOptions(): string[];
    eligibleForTwoPass(): boolean;
}
export declare class AV1Config extends BaseConfig {
    getVideoCodec(): string;
    getPresetOptions(): string[];
    getBitrateOptions(): string[];
    getEncoderOptions(): string[];
    eligibleForTwoPass(): boolean;
}
export declare class NvencSwDecodeConfig extends BaseHWConfig {
    getDevice(): string;
    getBaseInputOptions(): string[];
    getBaseOutputOptions(target: TranscodeTarget, videoStream: VideoStreamInfo, audioStream?: AudioStreamInfo): string[];
    getFilterOptions(videoStream: VideoStreamInfo): string[];
    getPresetOptions(): string[];
    getBitrateOptions(): string[];
    getEncoderOptions(): string[];
    getRefs(): number;
}
export declare class NvencHwDecodeConfig extends NvencSwDecodeConfig {
    getBaseInputOptions(): string[];
    isFrameVertical(videoStream: VideoStreamInfo): boolean;
    getFilterOptions(videoStream: VideoStreamInfo): string[];
    getToneMapping(videoStream: VideoStreamInfo): string[];
    getInputThreadOptions(): string[];
    getEncoderOptions(): string[];
}
export declare class QsvSwDecodeConfig extends BaseHWConfig {
    getBaseInputOptions(): string[];
    getBaseOutputOptions(target: TranscodeTarget, videoStream: VideoStreamInfo, audioStream?: AudioStreamInfo): string[];
    getFilterOptions(videoStream: VideoStreamInfo): string[];
    getPresetOptions(): string[];
    getBitrateOptions(): string[];
    getBFrames(): number;
    getRefs(): number;
    useCQP(): boolean;
    getScaling(videoStream: VideoStreamInfo): string;
    getEncoderOptions(): string[];
}
export declare class QsvHwDecodeConfig extends QsvSwDecodeConfig {
    getBaseInputOptions(): string[];
    isFrameVertical(videoStream: VideoStreamInfo): boolean;
    getFilterOptions(videoStream: VideoStreamInfo): string[];
    getToneMapping(videoStream: VideoStreamInfo): string[];
    getInputThreadOptions(): string[];
}
export declare class VaapiSwDecodeConfig extends BaseHWConfig {
    getBaseInputOptions(): string[];
    getFilterOptions(videoStream: VideoStreamInfo): string[];
    getPresetOptions(): string[];
    getBitrateOptions(): string[];
    useCQP(): boolean;
    getEncoderOptions(): string[];
}
export declare class VaapiHwDecodeConfig extends VaapiSwDecodeConfig {
    getBaseInputOptions(): string[];
    isFrameVertical(videoStream: VideoStreamInfo): boolean;
    getFilterOptions(videoStream: VideoStreamInfo): string[];
    getToneMapping(videoStream: VideoStreamInfo): string[];
    getInputThreadOptions(): string[];
}
export declare class RkmppSwDecodeConfig extends BaseHWConfig {
    eligibleForTwoPass(): boolean;
    getBaseInputOptions(): string[];
    getPresetOptions(): string[];
    getBitrateOptions(): string[];
    getVideoCodec(): string;
}
export declare class RkmppHwDecodeConfig extends RkmppSwDecodeConfig {
    getBaseInputOptions(): string[];
    isFrameVertical(videoStream: VideoStreamInfo): boolean;
    getFilterOptions(videoStream: VideoStreamInfo): string[];
}
