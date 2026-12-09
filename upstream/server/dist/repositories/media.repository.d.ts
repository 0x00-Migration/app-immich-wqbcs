import { Writable } from 'node:stream';
import { Exif } from "../database.js";
import { RawExtractedFormat } from "../enum.js";
import { LoggingRepository } from "./logging.repository.js";
import type { Bitmap, DecodeToBufferOptions, GenerateThumbhashOptions, GenerateThumbnailOptions, ImageDimensions, ProbeOptions, TranscodeCommand, VideoInfo, VideoPacketInfo } from "../types.js";
export type ExtractResult = {
    buffer: Buffer;
    format: RawExtractedFormat;
};
export declare class MediaRepository {
    private logger;
    constructor(logger: LoggingRepository);
    extract(input: string): Promise<ExtractResult | null>;
    writeExif(tags: Partial<Exif>, output: string): Promise<boolean>;
    copyTagGroup(tagGroup: string, source: string, target: string): Promise<boolean>;
    decodeImage(input: string | Buffer, options: DecodeToBufferOptions): Promise<Bitmap>;
    private edit;
    generateThumbnail(image: Bitmap, options: GenerateThumbnailOptions, output: string): Promise<void>;
    private getImageDecodingPipeline;
    private getPipelineColorspace;
    private transform;
    private raw;
    private encoded;
    private tag;
    generateThumbhash(image: Bitmap, options: GenerateThumbhashOptions): Promise<Buffer>;
    probe(input: string, options?: ProbeOptions): Promise<VideoInfo>;
    probePackets(input: string, streamIndex: number): Promise<VideoPacketInfo | null>;
    transcode(input: string, output: string | Writable, options: TranscodeCommand): Promise<void>;
    getImageMetadata(input: string | Buffer): Promise<ImageDimensions & {
        isTransparent: boolean;
    }>;
    private configureFfmpegCall;
    private parseInt;
    private parseFloat;
    private parseOptionalInt;
    private parseEnum;
    private parseRational;
    private parseFrameRate;
    private getDar;
    private parseVideoProfile;
    private compareStreams;
    private cfrOutputFrames;
}
