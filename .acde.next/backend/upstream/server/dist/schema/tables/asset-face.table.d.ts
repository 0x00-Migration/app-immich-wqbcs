import { Timestamp, type Generated } from '@immich/sql-tools';
import { AssetVisibility, SourceType } from "../../enum.js";
export declare class AssetFaceTable {
    id: Generated<string>;
    assetId: string;
    personGroupId: string | null;
    imageWidth: Generated<number>;
    imageHeight: Generated<number>;
    boundingBoxX1: Generated<number>;
    boundingBoxY1: Generated<number>;
    boundingBoxX2: Generated<number>;
    boundingBoxY2: Generated<number>;
    sourceType: Generated<SourceType>;
    deletedAt: Timestamp | null;
    updatedAt: Generated<Timestamp>;
    updateId: Generated<string>;
    isVisible: Generated<boolean>;
    ownerId: Generated<string>;
    assetVisibility: Generated<AssetVisibility>;
    assetDeletedAt: Timestamp | null;
}
