import { Timestamp, type Generated } from '@immich/sql-tools';
import { AssetEditAction, type AssetEditParameters } from "../../dtos/editing.dto.js";
export declare class AssetEditTable {
    id: Generated<string>;
    assetId: string;
    action: AssetEditAction;
    parameters: AssetEditParameters;
    sequence: number;
    updatedAt: Generated<Timestamp>;
    updateId: Generated<string>;
}
