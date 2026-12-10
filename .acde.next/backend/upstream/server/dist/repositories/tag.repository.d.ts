import type { InsertQueryBuilder, Insertable, Kysely, QueryCreator, Selectable, Updateable } from 'kysely';
import { LoggingRepository } from "./logging.repository.js";
import { DB } from "../schema/index.js";
import { TagAssetTable } from "../schema/tables/tag-asset.table.js";
import { TagTable } from "../schema/tables/tag.table.js";
export declare class TagRepository {
    private db;
    private logger;
    constructor(db: Kysely<DB>, logger: LoggingRepository);
    get(id: string): Promise<{
        id: string;
        value: string;
        createdAt: Date;
        updatedAt: Date;
        color: string | null;
        parentId: string | null;
    } | undefined>;
    getByValue(userId: string, value: string): Promise<{
        id: string;
        value: string;
        createdAt: Date;
        updatedAt: Date;
        color: string | null;
        parentId: string | null;
    } | undefined>;
    getAssetIdsByTagId(tagId: string): Promise<string[]>;
    upsertValue({ userId, value, parentId: _parentId }: {
        userId: string;
        value: string;
        parentId?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        value: string;
        userId: string;
        color: string | null;
        parentId: string | null;
    }>;
    getAll(userId: string): Promise<{
        id: string;
        value: string;
        createdAt: Date;
        updatedAt: Date;
        color: string | null;
        parentId: string | null;
    }[]>;
    create(tag: Insertable<TagTable>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        value: string;
        userId: string;
        color: string | null;
        parentId: string | null;
    }>;
    update(id: string, dto: Updateable<TagTable>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        value: string;
        userId: string;
        color: string | null;
        parentId: string | null;
    }>;
    delete(id: string): Promise<void>;
    getAssetIds(tagId: string, assetIds: string[]): Promise<Set<string>>;
    addAssetIds(tagId: string, assetIds: string[]): Promise<void>;
    removeAssetIds(tagId: string, assetIds: string[]): Promise<void>;
    upsertAssetIds(items: Insertable<TagAssetTable>[]): Promise<{
        assetId: string;
        tagId: string;
    }[]>;
    replaceAssetTags(assetId: string, tagIds: string[]): Promise<{
        assetId: string;
        tagId: string;
    }[] | undefined>;
    deleteEmptyTags(): Promise<void>;
    insertTagWithClosures(insertTag: (db: QueryCreator<DB>) => InsertQueryBuilder<DB, 'tag', Selectable<TagTable>>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        value: string;
        userId: string;
        color: string | null;
        parentId: string | null;
    }>;
}
