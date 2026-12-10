import { SystemMetadataKey } from "../../enum.js";
import type { SystemMetadata } from "../../types.js";
export declare class SystemMetadataTable<T extends keyof SystemMetadata = SystemMetadataKey> {
    key: T;
    value: SystemMetadata[T];
}
