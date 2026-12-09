import { type Insertable, type Kysely, type Updateable } from 'kysely';
import { AssetFace, PersonUser } from "../database.js";
import { PersonUserRole } from "../dtos/person.dto.js";
import { AssetVisibility, SourceType } from "../enum.js";
import { type YearMonthDay } from "./asset.repository.js";
import { DB } from "../schema/index.js";
import { AssetFaceTable } from "../schema/tables/asset-face.table.js";
import { FaceSearchTable } from "../schema/tables/face-search.table.js";
import { PersonGroupTable } from "../schema/tables/person-group.table.js";
import { PersonTable } from "../schema/tables/person.table.js";
import { type PaginationOptions } from "../utils/pagination.js";
export interface PersonFilterOptions {
    sharedById?: string;
    sharedWithId?: string;
    isFavorite?: boolean;
    isHidden?: boolean;
    name?: string;
}
export interface PersonSearchOptions extends PersonFilterOptions {
    partnerIds: string[];
    withHidden: boolean;
    closestFaceAssetId?: string;
    closestPersonId?: string;
}
export interface PersonNameSearchOptions {
    withHidden?: boolean;
}
export interface PersonNameResponse {
    personGroupId: string;
    name: string;
}
export interface AssetFaceId {
    assetId: string;
    personGroupId: string;
}
export interface UpdateGroupIdData {
    oldPersonGroupId: string;
    ownerId: string;
    newPersonGroupId: string;
}
export interface UpdateFacesData {
    oldPersonGroupId?: string;
    faceIds?: string[];
    ownerId?: string;
    newPersonGroupId: string;
}
export interface PersonStatistics {
    assets: number;
}
export interface DeleteFacesOptions {
    sourceType: SourceType;
}
export interface GetAllPeopleOptions {
    ownerId?: string;
    thumbnailPath?: string;
    faceAssetId?: string | null;
    isHidden?: boolean;
}
export interface GetAllFacesOptions {
    personGroupId?: string | null;
    assetId?: string;
    sourceType?: SourceType;
    clusterGroupId?: string;
}
export type UnassignFacesOptions = DeleteFacesOptions & {
    clusterGroupId?: string;
};
export type GetFacesOptions = WithPersonOptions & {
    isVisible?: boolean;
};
export type PersonId = {
    ownerId: string;
    personGroupId: string;
};
export type ReassignCluster = {
    userId: string;
    newClusterId: string;
};
export type WithPersonOptions = {
    viewingUserId: string;
};
export declare class PersonRepository {
    private db;
    constructor(db: Kysely<DB>);
    reassignFaces({ oldPersonGroupId, faceIds, ownerId, newPersonGroupId }: UpdateFacesData): Promise<number>;
    updateGroupId({ oldPersonGroupId, ownerId, newPersonGroupId }: UpdateGroupIdData): Promise<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
    }>;
    unassignFaces({ sourceType, clusterGroupId }: UnassignFacesOptions): Promise<void>;
    delete(personGroupIds: string[], ownerId?: string): Promise<{
        ownerId: string;
        thumbnailPath: string;
        personGroupId: string;
    }[]>;
    deleteGroups(ids: string[]): Promise<void>;
    deleteEmptyGroups(): Promise<number>;
    deleteOrphanedClusterGroups(): Promise<number>;
    deleteFaces({ sourceType }: DeleteFacesOptions): Promise<void>;
    getAllFaces(options?: GetAllFacesOptions): AsyncIterableIterator<{
        id: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        deletedAt: Date | null;
        assetId: string;
        isVisible: boolean;
        personGroupId: string | null;
        imageWidth: number;
        imageHeight: number;
        boundingBoxX1: number;
        boundingBoxY1: number;
        boundingBoxX2: number;
        boundingBoxY2: number;
        sourceType: SourceType;
        assetVisibility: AssetVisibility;
        assetDeletedAt: Date | null;
    } & Partial<Omit<unknown, "id" | "updatedAt" | "ownerId" | "updateId" | "deletedAt" | "assetId" | "isVisible" | "personGroupId" | "imageWidth" | "imageHeight" | "boundingBoxX1" | "boundingBoxY1" | "boundingBoxX2" | "boundingBoxY2" | "sourceType" | "assetVisibility" | "assetDeletedAt">>>;
    getAll(options?: GetAllPeopleOptions): AsyncIterableIterator<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
    } & Partial<Omit<unknown, "createdAt" | "name" | "updatedAt" | "ownerId" | "updateId" | "isFavorite" | "color" | "birthDate" | "thumbnailPath" | "isHidden" | "personGroupId" | "faceAssetId">>>;
    forBirthdayMemories(ownerId: string, { year, month, day }: YearMonthDay): Promise<{
        personGroupId: string;
        name: string;
        birthDate: {
            year: number;
            month: number;
            day: number;
        };
    }[]>;
    getFileSamples(): Promise<{
        ownerId: string;
        thumbnailPath: string;
        personGroupId: string;
    }[]>;
    getAllForUser(pagination: PaginationOptions, userId: string, options: PersonSearchOptions): Promise<{
        total: number;
        hidden: number;
        items: {
            createdAt: string;
            name: string;
            updatedAt: string;
            ownerId: string;
            updateId: string;
            isFavorite: boolean;
            color: string | null;
            birthDate: string | null;
            thumbnailPath: string;
            isHidden: boolean;
            personGroupId: string;
            faceAssetId: string | null;
            faceCount: number;
            otherPeople: {
                role: PersonUserRole;
                sharedById: string;
                name: string;
                birthDate: string | null;
            }[];
            sharedBy: PersonUser[];
            sharedWith: PersonUser[];
        }[];
        hasNextPage: boolean;
    }>;
    getAllWithoutFaces(): Promise<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
    }[]>;
    getFaces(assetId: string, options: GetFacesOptions): Promise<{
        id: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        deletedAt: Date | null;
        assetId: string;
        isVisible: boolean;
        personGroupId: string | null;
        imageWidth: number;
        imageHeight: number;
        boundingBoxX1: number;
        boundingBoxY1: number;
        boundingBoxX2: number;
        boundingBoxY2: number;
        sourceType: SourceType;
        assetVisibility: AssetVisibility;
        assetDeletedAt: Date | null;
        person: {
            createdAt: string;
            name: string;
            updatedAt: string;
            ownerId: string;
            updateId: string;
            isFavorite: boolean;
            color: string | null;
            birthDate: string | null;
            thumbnailPath: string;
            isHidden: boolean;
            personGroupId: string;
            faceAssetId: string | null;
            otherPeople: {
                role: PersonUserRole;
                sharedById: string;
                name: string;
                birthDate: string | null;
            }[];
            sharedBy: PersonUser[];
            sharedWith: PersonUser[];
        } | null;
    }[]>;
    getFaceById(id: string, { viewingUserId }: WithPersonOptions): Promise<{
        id: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        deletedAt: Date | null;
        assetId: string;
        isVisible: boolean;
        personGroupId: string | null;
        imageWidth: number;
        imageHeight: number;
        boundingBoxX1: number;
        boundingBoxY1: number;
        boundingBoxX2: number;
        boundingBoxY2: number;
        sourceType: SourceType;
        assetVisibility: AssetVisibility;
        assetDeletedAt: Date | null;
        person: {
            createdAt: string;
            name: string;
            updatedAt: string;
            ownerId: string;
            updateId: string;
            isFavorite: boolean;
            color: string | null;
            birthDate: string | null;
            thumbnailPath: string;
            isHidden: boolean;
            personGroupId: string;
            faceAssetId: string | null;
            otherPeople: {
                role: PersonUserRole;
                sharedById: string;
                name: string;
                birthDate: string | null;
            }[];
            sharedBy: PersonUser[];
            sharedWith: PersonUser[];
        } | null;
    }>;
    getFaceForFacialRecognitionJob(id: string): Promise<{
        id: string;
        sourceType: SourceType;
        personGroupId: string | null;
        asset: {
            fileCreatedAt: string;
            ownerId: string;
            visibility: AssetVisibility;
            clusterGroupId: string;
        } | null;
        faceSearch: {
            embedding: string;
            faceId: string;
        } | null;
    } | undefined>;
    getDataForThumbnailGenerationJob({ ownerId, personGroupId }: PersonId): Promise<{
        type: import("../enum.js").AssetType;
        originalPath: string;
        ownerId: string;
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        oldWidth: number;
        oldHeight: number;
        exifOrientation: string | null;
        previewPath: string | null;
    } | undefined>;
    reassignFace(assetFaceId: string, newPersonGroupId: string): Promise<number>;
    getByGroupId({ ownerId, personGroupId }: PersonId): Promise<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
        otherPeople: {
            role: PersonUserRole;
            sharedById: string;
            name: string;
            birthDate: string | null;
        }[];
        sharedBy: PersonUser[];
        sharedWith: PersonUser[];
    } | undefined>;
    getForThumbnail({ ownerId, personGroupId }: PersonId): Promise<{
        thumbnailPath: string | null;
        sharedThumbnailPath: string | null;
    } | undefined>;
    getByName(userId: string, personName: string, { withHidden }: PersonNameSearchOptions): Promise<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
        otherPeople: {
            role: PersonUserRole;
            sharedById: string;
            name: string;
            birthDate: string | null;
        }[];
        sharedBy: PersonUser[];
        sharedWith: PersonUser[];
    }[]>;
    getDistinctNames(userId: string, { withHidden }: PersonNameSearchOptions): Promise<PersonNameResponse[]>;
    getStatistics(personGroupId: string, { ownerId, partnerIds }: {
        ownerId: string;
        partnerIds: string[];
    }): Promise<PersonStatistics>;
    create(person: Insertable<PersonTable>): Promise<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
        otherPeople: {
            role: PersonUserRole;
            sharedById: string;
            name: string;
            birthDate: string | null;
        }[];
        sharedBy: PersonUser[];
        sharedWith: PersonUser[];
    }>;
    createAll(people: Insertable<PersonTable>[]): Promise<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
    }[]>;
    createGroup(ownerId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        clusterGroupId: string;
        createId: string;
    }>;
    reassignCluster({ userId, newClusterId }: ReassignCluster): Promise<void>;
    createGroups(personGroups: Insertable<PersonGroupTable>[]): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        updateId: string;
        clusterGroupId: string;
        createId: string;
    }[]>;
    refreshFaces(facesToAdd: (Insertable<AssetFaceTable> & {
        assetId: string;
    })[], faceIdsToRemove: string[], embeddingsToAdd?: Insertable<FaceSearchTable>[]): Promise<void>;
    update(person: Updateable<PersonTable> & PersonId): Promise<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
        otherPeople: {
            role: PersonUserRole;
            sharedById: string;
            name: string;
            birthDate: string | null;
        }[];
        sharedBy: PersonUser[];
        sharedWith: PersonUser[];
    }>;
    updateForWritableOwners({ userId, personGroupId }: {
        userId: string;
        personGroupId: string;
    }, person: Pick<Updateable<PersonTable>, 'name' | 'birthDate'>): Promise<void>;
    updateAll(people: Insertable<PersonTable>[]): Promise<void>;
    getFacesByIds(ids: AssetFaceId[], { viewingUserId }: WithPersonOptions): Promise<{
        id: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        deletedAt: Date | null;
        assetId: string;
        isVisible: boolean;
        personGroupId: string | null;
        imageWidth: number;
        imageHeight: number;
        boundingBoxX1: number;
        boundingBoxY1: number;
        boundingBoxX2: number;
        boundingBoxY2: number;
        sourceType: SourceType;
        assetVisibility: AssetVisibility;
        assetDeletedAt: Date | null;
        person: {
            createdAt: string;
            name: string;
            updatedAt: string;
            ownerId: string;
            updateId: string;
            isFavorite: boolean;
            color: string | null;
            birthDate: string | null;
            thumbnailPath: string;
            isHidden: boolean;
            personGroupId: string;
            faceAssetId: string | null;
            otherPeople: {
                role: PersonUserRole;
                sharedById: string;
                name: string;
                birthDate: string | null;
            }[];
            sharedBy: PersonUser[];
            sharedWith: PersonUser[];
        } | null;
    }[]>;
    getRandomFace(personGroupId: string): Promise<{
        id: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        deletedAt: Date | null;
        assetId: string;
        isVisible: boolean;
        personGroupId: string | null;
        imageWidth: number;
        imageHeight: number;
        boundingBoxX1: number;
        boundingBoxY1: number;
        boundingBoxX2: number;
        boundingBoxY2: number;
        sourceType: SourceType;
        assetVisibility: AssetVisibility;
        assetDeletedAt: Date | null;
    } | undefined>;
    getLatestFaceDate(): Promise<string | undefined>;
    createAssetFace(face: Insertable<AssetFaceTable>): Promise<void>;
    deleteAssetFace(id: string): Promise<void>;
    softDeleteAssetFaces(id: string): Promise<void>;
    updateVisibility(visible: AssetFace[], hidden: AssetFace[]): Promise<void>;
    getForFeatureFaceUpdate({ personGroupId, assetId }: {
        personGroupId: string;
        assetId: string;
    }): Promise<{
        id: string;
    } | undefined>;
    getForMergePerson(personGroupIds: string[]): Promise<{
        createdAt: Date;
        name: string;
        updatedAt: Date;
        ownerId: string;
        updateId: string;
        isFavorite: boolean;
        color: string | null;
        birthDate: Date | null;
        thumbnailPath: string;
        isHidden: boolean;
        personGroupId: string;
        faceAssetId: string | null;
    }[]>;
}
