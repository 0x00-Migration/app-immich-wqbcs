import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class AssetOcrTable {
    id: Generated<string>;
    assetId: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    x3: number;
    y3: number;
    x4: number;
    y4: number;
    boxScore: number;
    textScore: number;
    text: string;
    isVisible: Generated<boolean>;
    updatedAt: Generated<Timestamp>;
    updateId: Generated<string>;
}
