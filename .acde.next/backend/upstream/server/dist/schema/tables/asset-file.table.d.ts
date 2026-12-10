import { Timestamp, type Generated } from '@immich/sql-tools';
import { AssetFileType } from "../../enum.js";
export declare class AssetFileTable {
    id: Generated<string>;
    assetId: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    type: AssetFileType;
    path: string;
    updateId: Generated<string>;
    isEdited: Generated<boolean>;
    isProgressive: Generated<boolean>;
    isTransparent: Generated<boolean>;
}
