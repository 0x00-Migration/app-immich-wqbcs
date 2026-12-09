import { type Generated } from '@immich/sql-tools';
import type { PathType } from "../../enum.js";
export declare class MoveTable {
    id: Generated<string>;
    entityId: string;
    pathType: PathType;
    oldPath: string;
    newPath: string;
}
