import { type Insertable, type Kysely, type Updateable } from 'kysely';
import { type PathType } from "../enum.js";
import { DB } from "../schema/index.js";
import { MoveTable } from "../schema/tables/move.table.js";
export declare class MoveRepository {
    private db;
    constructor(db: Kysely<DB>);
    create(entity: Insertable<MoveTable>): Promise<{
        id: string;
        entityId: string;
        pathType: PathType;
        oldPath: string;
        newPath: string;
    }>;
    getByEntity(entityId: string, pathType: PathType): Promise<{
        id: string;
        entityId: string;
        pathType: PathType;
        oldPath: string;
        newPath: string;
    } | undefined>;
    update(id: string, entity: Updateable<MoveTable>): Promise<{
        id: string;
        entityId: string;
        pathType: PathType;
        oldPath: string;
        newPath: string;
    }>;
    delete(id: string): Promise<{
        id: string;
        entityId: string;
        pathType: PathType;
        oldPath: string;
        newPath: string;
    }>;
    cleanMoveHistory(): Promise<void>;
    cleanMoveHistorySingle(assetId: string): Promise<void>;
}
