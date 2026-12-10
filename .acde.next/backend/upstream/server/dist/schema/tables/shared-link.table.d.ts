import { Timestamp, type Generated } from '@immich/sql-tools';
import { SharedLinkType } from "../../enum.js";
export declare class SharedLinkTable {
    id: Generated<string>;
    description: string | null;
    userId: string;
    key: Buffer;
    type: SharedLinkType;
    createdAt: Generated<Timestamp>;
    expiresAt: Timestamp | null;
    allowUpload: boolean;
    albumId: string | null;
    allowDownload: Generated<boolean>;
    showExif: Generated<boolean>;
    password: string | null;
    slug: string | null;
}
