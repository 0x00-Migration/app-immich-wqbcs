import { type Kysely } from 'kysely';
import { MapAsset } from "../dtos/asset-response.dto.js";
import { AssetType } from "../enum.js";
import { DB } from "../schema/index.js";
interface DuplicateSearch {
    assetId: string;
    embedding: string;
    maxDistance: number;
    type: AssetType;
    userIds: string[];
}
interface DuplicateMergeOptions {
    targetId: string | null;
    assetIds: string[];
    sourceIds: string[];
}
export declare class DuplicateRepository {
    private db;
    constructor(db: Kysely<DB>);
    getAll(userId: string): Promise<{
        assets: MapAsset[];
        duplicateId: string;
    }[]>;
    cleanupSingletonGroups(userId: string): Promise<void>;
    get(userId: string, duplicateId: string): Promise<{
        duplicateId: string;
        assets: MapAsset[];
    } | undefined>;
    delete(userId: string, id: string): Promise<void>;
    deleteAll(userId: string, ids: string[]): Promise<void>;
    search({ assetId, embedding, maxDistance, type, userIds }: DuplicateSearch): Promise<{
        duplicateId: string | null;
        assetId: string;
        distance: number;
    }[]>;
    merge(options: DuplicateMergeOptions): Promise<void>;
}
export {};
