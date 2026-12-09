import { Timestamp, type Generated } from '@immich/sql-tools';
export declare class PersonTable {
    ownerId: string;
    personGroupId: string;
    createdAt: Generated<Timestamp>;
    updatedAt: Generated<Timestamp>;
    name: Generated<string>;
    thumbnailPath: Generated<string>;
    isHidden: Generated<boolean>;
    birthDate: Timestamp | null;
    faceAssetId: string | null;
    isFavorite: Generated<boolean>;
    color: string | null;
    updateId: Generated<string>;
}
