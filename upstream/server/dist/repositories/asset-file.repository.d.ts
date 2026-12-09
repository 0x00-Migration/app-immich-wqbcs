import type { Kysely } from 'kysely';
import { AssetFileSearchDto } from "../dtos/asset-file.dto.js";
import { DB } from "../schema/index.js";
export declare class AssetFileRepository {
    private db;
    constructor(db: Kysely<DB>);
    get(id: string): Promise<{
        id: string;
        type: import("../enum.js").AssetFileType;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        path: string;
        isEdited: boolean;
        assetId: string;
        isProgressive: boolean;
        isTransparent: boolean;
    } | undefined>;
    search(dto: AssetFileSearchDto): Promise<{
        id: string;
        type: import("../enum.js").AssetFileType;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        path: string;
        isEdited: boolean;
        assetId: string;
        isProgressive: boolean;
        isTransparent: boolean;
    }[]>;
    delete(id: string): Promise<boolean>;
}
