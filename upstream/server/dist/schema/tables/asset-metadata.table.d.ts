import { Timestamp, type Generated } from '@immich/sql-tools';
import { AssetMetadataKey } from "../../enum.js";
export declare class AssetMetadataTable {
    assetId: string;
    key: AssetMetadataKey | string;
    value: Record<string, unknown>;
    updateId: Generated<string>;
    updatedAt: Generated<Timestamp>;
}
