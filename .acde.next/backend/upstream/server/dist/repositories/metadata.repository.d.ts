import { BinaryField, Tags } from 'exiftool-vendored';
import { LoggingRepository } from "./logging.repository.js";
interface ExifDuration {
    Value: number;
    Scale?: number;
}
type StringOrNumber = string | number;
type TagsWithWrongTypes = 'FocalLength' | 'Duration' | 'Description' | 'ImageDescription' | 'RegionInfo' | 'TagsList' | 'Keywords' | 'HierarchicalSubject' | 'ISO' | 'LensModel';
export interface ImmichTags extends Omit<Tags, TagsWithWrongTypes> {
    ContentIdentifier?: string;
    MotionPhoto?: number;
    MotionPhotoVersion?: number;
    MotionPhotoPresentationTimestampUs?: number;
    MediaGroupUUID?: string;
    ImagePixelDepth?: string;
    FocalLength?: number;
    Duration?: number | string | ExifDuration;
    EmbeddedVideoType?: string;
    EmbeddedVideoFile?: BinaryField;
    MotionPhotoVideo?: BinaryField;
    TagsList?: StringOrNumber[];
    HierarchicalSubject?: StringOrNumber[];
    Keywords?: StringOrNumber | StringOrNumber[];
    ISO?: number | number[];
    Description?: StringOrNumber;
    ImageDescription?: StringOrNumber;
    LensModel?: StringOrNumber;
    RegionInfo?: {
        AppliedToDimensions: {
            W: number;
            H: number;
            Unit: string;
        };
        RegionList: {
            Area: {
                X: number | string;
                Y: number | string;
                W: number | string;
                H: number | string;
                Unit: string;
            };
            Rotation?: number;
            Type?: string;
            Name?: string;
        }[];
    };
    Device?: {
        Manufacturer?: string;
        ModelName?: string;
    };
    AndroidMake?: string;
    AndroidModel?: string;
    DeviceManufacturer?: string;
    DeviceModelName?: string;
    Author?: string;
    SamsungModel?: string;
}
export declare class MetadataRepository {
    private logger;
    private exiftool;
    constructor(logger: LoggingRepository);
    setMaxConcurrency(concurrency: number): void;
    teardown(): Promise<void>;
    readTags(path: string): Promise<ImmichTags>;
    extractBinaryTag(path: string, tagName: string): Promise<Buffer>;
    writeTags(path: string, tags: Partial<Tags>): Promise<void>;
}
export {};
