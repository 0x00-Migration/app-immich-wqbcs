import { type Insertable, type Kysely } from 'kysely';
import { AssetOcrResponseDto } from "../dtos/ocr.dto.js";
import { DB } from "../schema/index.js";
import { AssetOcrTable } from "../schema/tables/asset-ocr.table.js";
export declare class OcrRepository {
    private db;
    constructor(db: Kysely<DB>);
    getById(id: string): Promise<{
        id: string;
        updatedAt: Date;
        text: string;
        updateId: string;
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
        isVisible: boolean;
    } | undefined>;
    getByAssetId(id: string, options?: {
        isVisible?: boolean;
    }): Promise<{
        id: string;
        updatedAt: Date;
        text: string;
        updateId: string;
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
        isVisible: boolean;
    }[]>;
    deleteAll(): Promise<void>;
    upsert(assetId: string, ocrDataList: Insertable<AssetOcrTable>[], searchText: string): Promise<{
        dummy: unknown;
    }[]>;
    updateOcrVisibilities(assetId: string, visible: AssetOcrResponseDto[], hidden: AssetOcrResponseDto[], searchText: string): Promise<void>;
}
