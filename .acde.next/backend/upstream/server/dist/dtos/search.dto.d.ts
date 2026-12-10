import z from 'zod';
import { Place } from "../database.js";
import { AssetOrder, SearchOrderField } from "../enum.js";
export declare enum SearchSuggestionType {
    COUNTRY = "country",
    STATE = "state",
    CITY = "city",
    CAMERA_MAKE = "camera-make",
    CAMERA_MODEL = "camera-model",
    CAMERA_LENS_MODEL = "camera-lens-model"
}
declare const IdFilterSchema: z.ZodObject<{
    eq: z.ZodOptional<z.ZodUUID>;
    ne: z.ZodOptional<z.ZodUUID>;
}, z.z.core.$strip>;
declare const IdFilterNullableSchema: z.ZodObject<{
    eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.z.core.$strip>;
declare const IdsFilterSchema: z.ZodObject<{
    any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
}, z.z.core.$strip>;
declare const StringFilterSchema: z.ZodObject<{
    in: z.ZodOptional<z.ZodArray<z.ZodString>>;
    notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
    eq: z.ZodOptional<z.ZodString>;
    ne: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>;
declare const StringFilterNullableSchema: z.ZodObject<{
    in: z.ZodOptional<z.ZodArray<z.ZodString>>;
    notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
    eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.z.core.$strip>;
declare const StringPatternFilterSchema: z.ZodObject<{
    like: z.ZodOptional<z.ZodString>;
    notLike: z.ZodOptional<z.ZodString>;
    startsWith: z.ZodOptional<z.ZodString>;
    endsWith: z.ZodOptional<z.ZodString>;
    in: z.ZodOptional<z.ZodArray<z.ZodString>>;
    notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
    eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.z.core.$strip>;
declare const NumberFilterSchema: z.ZodObject<{
    lt: z.ZodOptional<z.ZodNumber>;
    lte: z.ZodOptional<z.ZodNumber>;
    gt: z.ZodOptional<z.ZodNumber>;
    gte: z.ZodOptional<z.ZodNumber>;
    in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    eq: z.ZodOptional<z.ZodNumber>;
    ne: z.ZodOptional<z.ZodNumber>;
}, z.z.core.$strip>;
declare const NumberFilterNullableSchema: z.ZodObject<{
    lt: z.ZodOptional<z.ZodNumber>;
    lte: z.ZodOptional<z.ZodNumber>;
    gt: z.ZodOptional<z.ZodNumber>;
    gte: z.ZodOptional<z.ZodNumber>;
    in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.z.core.$strip>;
declare const DateFilterSchema: z.ZodObject<{
    gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
}, z.z.core.$strip>;
declare const DateFilterNullableSchema: z.ZodObject<{
    gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
    ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
}, z.z.core.$strip>;
export declare const DEFAULT_SEARCH_ORDER: {
    field: SearchOrderField;
    direction: AssetOrder;
};
export declare const SearchOrderSchema: z.ZodObject<{
    field: z.ZodDefault<z.ZodEnum<typeof SearchOrderField>>;
    direction: z.ZodDefault<z.ZodEnum<typeof AssetOrder>>;
}, z.z.core.$strip>;
declare const SearchFilterBranchSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodObject<{
        eq: z.ZodOptional<z.ZodUUID>;
        ne: z.ZodOptional<z.ZodUUID>;
    }, z.z.core.$strip>>;
    libraryId: z.ZodOptional<z.ZodObject<{
        eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.z.core.$strip>>;
    type: z.ZodOptional<z.ZodObject<{
        eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
        ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
        in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
    }, z.z.core.$strip>>;
    visibility: z.ZodOptional<z.ZodObject<{
        eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
        ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
        in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
    }, z.z.core.$strip>>;
    isFavorite: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    isMotion: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    isOffline: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    isEncoded: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    hasAlbums: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    hasPeople: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    hasTags: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    city: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    state: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    country: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    make: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    model: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    lensModel: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    description: z.ZodOptional<z.ZodObject<{
        like: z.ZodOptional<z.ZodString>;
        notLike: z.ZodOptional<z.ZodString>;
        startsWith: z.ZodOptional<z.ZodString>;
        endsWith: z.ZodOptional<z.ZodString>;
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    originalFileName: z.ZodOptional<z.ZodObject<{
        like: z.ZodOptional<z.ZodString>;
        notLike: z.ZodOptional<z.ZodString>;
        startsWith: z.ZodOptional<z.ZodString>;
        endsWith: z.ZodOptional<z.ZodString>;
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    originalPath: z.ZodOptional<z.ZodObject<{
        like: z.ZodOptional<z.ZodString>;
        notLike: z.ZodOptional<z.ZodString>;
        startsWith: z.ZodOptional<z.ZodString>;
        endsWith: z.ZodOptional<z.ZodString>;
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    ocr: z.ZodOptional<z.ZodObject<{
        matches: z.ZodString;
    }, z.z.core.$strip>>;
    rating: z.ZodOptional<z.ZodObject<{
        lt: z.ZodOptional<z.ZodNumber>;
        lte: z.ZodOptional<z.ZodNumber>;
        gt: z.ZodOptional<z.ZodNumber>;
        gte: z.ZodOptional<z.ZodNumber>;
        in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.z.core.$strip>>;
    fileSizeInBytes: z.ZodOptional<z.ZodObject<{
        lt: z.ZodOptional<z.ZodNumber>;
        lte: z.ZodOptional<z.ZodNumber>;
        gt: z.ZodOptional<z.ZodNumber>;
        gte: z.ZodOptional<z.ZodNumber>;
        in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        eq: z.ZodOptional<z.ZodNumber>;
        ne: z.ZodOptional<z.ZodNumber>;
    }, z.z.core.$strip>>;
    takenAt: z.ZodOptional<z.ZodObject<{
        gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    }, z.z.core.$strip>>;
    createdAt: z.ZodOptional<z.ZodObject<{
        gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    }, z.z.core.$strip>>;
    updatedAt: z.ZodOptional<z.ZodObject<{
        gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    }, z.z.core.$strip>>;
    trashedAt: z.ZodOptional<z.ZodObject<{
        gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
    }, z.z.core.$strip>>;
    personIds: z.ZodOptional<z.ZodObject<{
        any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    }, z.z.core.$strip>>;
    tagIds: z.ZodOptional<z.ZodObject<{
        any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    }, z.z.core.$strip>>;
    albumIds: z.ZodOptional<z.ZodObject<{
        any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    }, z.z.core.$strip>>;
    checksum: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodString>;
        ne: z.ZodOptional<z.ZodString>;
    }, z.z.core.$strip>>;
    encodedVideoPath: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodString>;
        ne: z.ZodOptional<z.ZodString>;
    }, z.z.core.$strip>>;
}, z.z.core.$strict>;
export declare const SearchFilterSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodObject<{
        eq: z.ZodOptional<z.ZodUUID>;
        ne: z.ZodOptional<z.ZodUUID>;
    }, z.z.core.$strip>>;
    libraryId: z.ZodOptional<z.ZodObject<{
        eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.z.core.$strip>>;
    type: z.ZodOptional<z.ZodObject<{
        eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
        ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
        in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
    }, z.z.core.$strip>>;
    visibility: z.ZodOptional<z.ZodObject<{
        eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
        ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
        in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
    }, z.z.core.$strip>>;
    isFavorite: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    isMotion: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    isOffline: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    isEncoded: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    hasAlbums: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    hasPeople: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    hasTags: z.ZodOptional<z.ZodObject<{
        eq: z.ZodBoolean;
    }, z.z.core.$strip>>;
    city: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    state: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    country: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    make: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    model: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    lensModel: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    description: z.ZodOptional<z.ZodObject<{
        like: z.ZodOptional<z.ZodString>;
        notLike: z.ZodOptional<z.ZodString>;
        startsWith: z.ZodOptional<z.ZodString>;
        endsWith: z.ZodOptional<z.ZodString>;
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    originalFileName: z.ZodOptional<z.ZodObject<{
        like: z.ZodOptional<z.ZodString>;
        notLike: z.ZodOptional<z.ZodString>;
        startsWith: z.ZodOptional<z.ZodString>;
        endsWith: z.ZodOptional<z.ZodString>;
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    originalPath: z.ZodOptional<z.ZodObject<{
        like: z.ZodOptional<z.ZodString>;
        notLike: z.ZodOptional<z.ZodString>;
        startsWith: z.ZodOptional<z.ZodString>;
        endsWith: z.ZodOptional<z.ZodString>;
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.z.core.$strip>>;
    ocr: z.ZodOptional<z.ZodObject<{
        matches: z.ZodString;
    }, z.z.core.$strip>>;
    rating: z.ZodOptional<z.ZodObject<{
        lt: z.ZodOptional<z.ZodNumber>;
        lte: z.ZodOptional<z.ZodNumber>;
        gt: z.ZodOptional<z.ZodNumber>;
        gte: z.ZodOptional<z.ZodNumber>;
        in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.z.core.$strip>>;
    fileSizeInBytes: z.ZodOptional<z.ZodObject<{
        lt: z.ZodOptional<z.ZodNumber>;
        lte: z.ZodOptional<z.ZodNumber>;
        gt: z.ZodOptional<z.ZodNumber>;
        gte: z.ZodOptional<z.ZodNumber>;
        in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        eq: z.ZodOptional<z.ZodNumber>;
        ne: z.ZodOptional<z.ZodNumber>;
    }, z.z.core.$strip>>;
    takenAt: z.ZodOptional<z.ZodObject<{
        gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    }, z.z.core.$strip>>;
    createdAt: z.ZodOptional<z.ZodObject<{
        gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    }, z.z.core.$strip>>;
    updatedAt: z.ZodOptional<z.ZodObject<{
        gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    }, z.z.core.$strip>>;
    trashedAt: z.ZodOptional<z.ZodObject<{
        gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
        ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
    }, z.z.core.$strip>>;
    personIds: z.ZodOptional<z.ZodObject<{
        any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    }, z.z.core.$strip>>;
    tagIds: z.ZodOptional<z.ZodObject<{
        any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    }, z.z.core.$strip>>;
    albumIds: z.ZodOptional<z.ZodObject<{
        any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    }, z.z.core.$strip>>;
    checksum: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodString>;
        ne: z.ZodOptional<z.ZodString>;
    }, z.z.core.$strip>>;
    encodedVideoPath: z.ZodOptional<z.ZodObject<{
        in: z.ZodOptional<z.ZodArray<z.ZodString>>;
        notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        eq: z.ZodOptional<z.ZodString>;
        ne: z.ZodOptional<z.ZodString>;
    }, z.z.core.$strip>>;
    or: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodUUID>;
            ne: z.ZodOptional<z.ZodUUID>;
        }, z.z.core.$strip>>;
        libraryId: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        type: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
        }, z.z.core.$strip>>;
        visibility: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
        }, z.z.core.$strip>>;
        isFavorite: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isMotion: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isOffline: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isEncoded: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasAlbums: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasPeople: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasTags: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        city: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        state: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        country: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        make: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        model: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        lensModel: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        description: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalFileName: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalPath: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        ocr: z.ZodOptional<z.ZodObject<{
            matches: z.ZodString;
        }, z.z.core.$strip>>;
        rating: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.z.core.$strip>>;
        fileSizeInBytes: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNumber>;
            ne: z.ZodOptional<z.ZodNumber>;
        }, z.z.core.$strip>>;
        takenAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        createdAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        updatedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        trashedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
        }, z.z.core.$strip>>;
        personIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        tagIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        albumIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        checksum: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        encodedVideoPath: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strict>>>;
}, z.z.core.$strict>;
export type IdFilter = z.infer<typeof IdFilterSchema>;
export type IdFilterNullable = z.infer<typeof IdFilterNullableSchema>;
export type IdsFilter = z.infer<typeof IdsFilterSchema>;
export type StringFilter = z.infer<typeof StringFilterSchema>;
export type StringFilterNullable = z.infer<typeof StringFilterNullableSchema>;
export type StringPatternFilter = z.infer<typeof StringPatternFilterSchema>;
export type NumberFilter = z.infer<typeof NumberFilterSchema>;
export type NumberFilterNullable = z.infer<typeof NumberFilterNullableSchema>;
export type DateFilter = z.infer<typeof DateFilterSchema>;
export type DateFilterNullable = z.infer<typeof DateFilterNullableSchema>;
export type SearchOrder = z.infer<typeof SearchOrderSchema>;
export type SearchFilter = z.infer<typeof SearchFilterSchema>;
export type SearchFilterBranch = z.infer<typeof SearchFilterBranchSchema>;
declare const NEW_SHAPE_FIELDS: readonly ["filter", "orderBy", "cursor"];
export declare const isNewShapeRequest: (dto: Partial<Record<(typeof NEW_SHAPE_FIELDS)[number], unknown>>) => boolean;
export declare const isAlbumConfined: (branch: SearchFilterBranch) => boolean;
export declare const isFullyAlbumConfined: (filter: SearchFilter) => boolean;
declare const RandomSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    libraryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    type: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
    isEncoded: z.ZodOptional<z.ZodBoolean>;
    isFavorite: z.ZodOptional<z.ZodBoolean>;
    isMotion: z.ZodOptional<z.ZodBoolean>;
    isOffline: z.ZodOptional<z.ZodBoolean>;
    visibility: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
    createdBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    createdAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    city: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    state: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    country: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    make: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lensModel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isNotInAlbum: z.ZodOptional<z.ZodBoolean>;
    personIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    tagIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
    albumIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    rating: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    ocr: z.ZodOptional<z.ZodString>;
    withDeleted: z.ZodOptional<z.ZodBoolean>;
    withExif: z.ZodOptional<z.ZodBoolean>;
    size: z.ZodDefault<z.ZodInt>;
    withStacked: z.ZodOptional<z.ZodBoolean>;
    withPeople: z.ZodOptional<z.ZodBoolean>;
    filter: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodUUID>;
            ne: z.ZodOptional<z.ZodUUID>;
        }, z.z.core.$strip>>;
        libraryId: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        type: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
        }, z.z.core.$strip>>;
        visibility: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
        }, z.z.core.$strip>>;
        isFavorite: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isMotion: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isOffline: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isEncoded: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasAlbums: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasPeople: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasTags: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        city: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        state: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        country: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        make: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        model: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        lensModel: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        description: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalFileName: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalPath: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        ocr: z.ZodOptional<z.ZodObject<{
            matches: z.ZodString;
        }, z.z.core.$strip>>;
        rating: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.z.core.$strip>>;
        fileSizeInBytes: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNumber>;
            ne: z.ZodOptional<z.ZodNumber>;
        }, z.z.core.$strip>>;
        takenAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        createdAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        updatedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        trashedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
        }, z.z.core.$strip>>;
        personIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        tagIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        albumIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        checksum: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        encodedVideoPath: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        or: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodUUID>;
                ne: z.ZodOptional<z.ZodUUID>;
            }, z.z.core.$strip>>;
            libraryId: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            type: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
                ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
                in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            }, z.z.core.$strip>>;
            visibility: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
                ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
                in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            }, z.z.core.$strip>>;
            isFavorite: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isMotion: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isOffline: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isEncoded: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasAlbums: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasPeople: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasTags: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            city: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            state: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            country: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            make: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            model: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            lensModel: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            description: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            originalFileName: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            originalPath: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            ocr: z.ZodOptional<z.ZodObject<{
                matches: z.ZodString;
            }, z.z.core.$strip>>;
            rating: z.ZodOptional<z.ZodObject<{
                lt: z.ZodOptional<z.ZodNumber>;
                lte: z.ZodOptional<z.ZodNumber>;
                gt: z.ZodOptional<z.ZodNumber>;
                gte: z.ZodOptional<z.ZodNumber>;
                in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.z.core.$strip>>;
            fileSizeInBytes: z.ZodOptional<z.ZodObject<{
                lt: z.ZodOptional<z.ZodNumber>;
                lte: z.ZodOptional<z.ZodNumber>;
                gt: z.ZodOptional<z.ZodNumber>;
                gte: z.ZodOptional<z.ZodNumber>;
                in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                eq: z.ZodOptional<z.ZodNumber>;
                ne: z.ZodOptional<z.ZodNumber>;
            }, z.z.core.$strip>>;
            takenAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            createdAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            updatedAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            trashedAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            }, z.z.core.$strip>>;
            personIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            tagIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            albumIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            checksum: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodString>;
                ne: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>;
            encodedVideoPath: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodString>;
                ne: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>;
        }, z.z.core.$strict>>>;
    }, z.z.core.$strict>>;
}, z.z.core.$strip>, false>;
export declare class RandomSearchDto extends RandomSearchDto_base {
}
declare const LargeAssetSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    libraryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    type: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
    isEncoded: z.ZodOptional<z.ZodBoolean>;
    isFavorite: z.ZodOptional<z.ZodBoolean>;
    isMotion: z.ZodOptional<z.ZodBoolean>;
    isOffline: z.ZodOptional<z.ZodBoolean>;
    visibility: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
    createdBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    createdAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    city: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    state: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    country: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    make: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lensModel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isNotInAlbum: z.ZodOptional<z.ZodBoolean>;
    personIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    tagIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
    albumIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    rating: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    ocr: z.ZodOptional<z.ZodString>;
    withDeleted: z.ZodOptional<z.ZodBoolean>;
    withExif: z.ZodOptional<z.ZodBoolean>;
    minFileSize: z.ZodOptional<z.z.ZodCoercedNumber<unknown>>;
    size: z.ZodDefault<z.z.ZodCoercedNumber<unknown>>;
}, z.z.core.$strip>, false>;
export declare class LargeAssetSearchDto extends LargeAssetSearchDto_base {
}
declare const MetadataSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    libraryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    type: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
    isEncoded: z.ZodOptional<z.ZodBoolean>;
    isFavorite: z.ZodOptional<z.ZodBoolean>;
    isMotion: z.ZodOptional<z.ZodBoolean>;
    isOffline: z.ZodOptional<z.ZodBoolean>;
    visibility: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
    createdBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    createdAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    city: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    state: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    country: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    make: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lensModel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isNotInAlbum: z.ZodOptional<z.ZodBoolean>;
    personIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    tagIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
    albumIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    rating: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    ocr: z.ZodOptional<z.ZodString>;
    withDeleted: z.ZodOptional<z.ZodBoolean>;
    withExif: z.ZodOptional<z.ZodBoolean>;
    size: z.ZodDefault<z.ZodInt>;
    withStacked: z.ZodOptional<z.ZodBoolean>;
    withPeople: z.ZodOptional<z.ZodBoolean>;
    filter: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodUUID>;
            ne: z.ZodOptional<z.ZodUUID>;
        }, z.z.core.$strip>>;
        libraryId: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        type: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
        }, z.z.core.$strip>>;
        visibility: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
        }, z.z.core.$strip>>;
        isFavorite: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isMotion: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isOffline: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isEncoded: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasAlbums: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasPeople: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasTags: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        city: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        state: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        country: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        make: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        model: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        lensModel: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        description: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalFileName: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalPath: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        ocr: z.ZodOptional<z.ZodObject<{
            matches: z.ZodString;
        }, z.z.core.$strip>>;
        rating: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.z.core.$strip>>;
        fileSizeInBytes: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNumber>;
            ne: z.ZodOptional<z.ZodNumber>;
        }, z.z.core.$strip>>;
        takenAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        createdAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        updatedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        trashedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
        }, z.z.core.$strip>>;
        personIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        tagIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        albumIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        checksum: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        encodedVideoPath: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        or: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodUUID>;
                ne: z.ZodOptional<z.ZodUUID>;
            }, z.z.core.$strip>>;
            libraryId: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            type: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
                ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
                in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            }, z.z.core.$strip>>;
            visibility: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
                ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
                in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            }, z.z.core.$strip>>;
            isFavorite: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isMotion: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isOffline: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isEncoded: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasAlbums: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasPeople: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasTags: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            city: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            state: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            country: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            make: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            model: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            lensModel: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            description: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            originalFileName: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            originalPath: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            ocr: z.ZodOptional<z.ZodObject<{
                matches: z.ZodString;
            }, z.z.core.$strip>>;
            rating: z.ZodOptional<z.ZodObject<{
                lt: z.ZodOptional<z.ZodNumber>;
                lte: z.ZodOptional<z.ZodNumber>;
                gt: z.ZodOptional<z.ZodNumber>;
                gte: z.ZodOptional<z.ZodNumber>;
                in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.z.core.$strip>>;
            fileSizeInBytes: z.ZodOptional<z.ZodObject<{
                lt: z.ZodOptional<z.ZodNumber>;
                lte: z.ZodOptional<z.ZodNumber>;
                gt: z.ZodOptional<z.ZodNumber>;
                gte: z.ZodOptional<z.ZodNumber>;
                in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                eq: z.ZodOptional<z.ZodNumber>;
                ne: z.ZodOptional<z.ZodNumber>;
            }, z.z.core.$strip>>;
            takenAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            createdAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            updatedAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            trashedAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            }, z.z.core.$strip>>;
            personIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            tagIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            albumIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            checksum: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodString>;
                ne: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>;
            encodedVideoPath: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodString>;
                ne: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>;
        }, z.z.core.$strict>>>;
    }, z.z.core.$strict>>;
    id: z.ZodOptional<z.ZodUUID>;
    description: z.ZodOptional<z.ZodString>;
    checksum: z.ZodOptional<z.ZodString>;
    originalFileName: z.ZodOptional<z.ZodString>;
    originalPath: z.ZodOptional<z.ZodString>;
    previewPath: z.ZodOptional<z.ZodString>;
    thumbnailPath: z.ZodOptional<z.ZodString>;
    encodedVideoPath: z.ZodOptional<z.ZodString>;
    order: z.ZodOptional<z.ZodEnum<typeof AssetOrder>>;
    page: z.ZodOptional<z.ZodInt>;
    orderBy: z.ZodOptional<z.ZodObject<{
        field: z.ZodDefault<z.ZodEnum<typeof SearchOrderField>>;
        direction: z.ZodDefault<z.ZodEnum<typeof AssetOrder>>;
    }, z.z.core.$strip>>;
    cursor: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class MetadataSearchDto extends MetadataSearchDto_base {
}
declare const StatisticsSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    libraryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    type: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
    isEncoded: z.ZodOptional<z.ZodBoolean>;
    isFavorite: z.ZodOptional<z.ZodBoolean>;
    isMotion: z.ZodOptional<z.ZodBoolean>;
    isOffline: z.ZodOptional<z.ZodBoolean>;
    visibility: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
    createdBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    createdAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    city: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    state: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    country: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    make: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lensModel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isNotInAlbum: z.ZodOptional<z.ZodBoolean>;
    personIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    tagIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
    albumIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    rating: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    ocr: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    filter: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodUUID>;
            ne: z.ZodOptional<z.ZodUUID>;
        }, z.z.core.$strip>>;
        libraryId: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        type: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
        }, z.z.core.$strip>>;
        visibility: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
        }, z.z.core.$strip>>;
        isFavorite: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isMotion: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isOffline: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isEncoded: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasAlbums: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasPeople: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasTags: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        city: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        state: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        country: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        make: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        model: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        lensModel: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        description: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalFileName: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalPath: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        ocr: z.ZodOptional<z.ZodObject<{
            matches: z.ZodString;
        }, z.z.core.$strip>>;
        rating: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.z.core.$strip>>;
        fileSizeInBytes: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNumber>;
            ne: z.ZodOptional<z.ZodNumber>;
        }, z.z.core.$strip>>;
        takenAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        createdAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        updatedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        trashedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
        }, z.z.core.$strip>>;
        personIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        tagIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        albumIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        checksum: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        encodedVideoPath: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        or: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodUUID>;
                ne: z.ZodOptional<z.ZodUUID>;
            }, z.z.core.$strip>>;
            libraryId: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            type: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
                ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
                in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            }, z.z.core.$strip>>;
            visibility: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
                ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
                in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            }, z.z.core.$strip>>;
            isFavorite: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isMotion: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isOffline: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isEncoded: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasAlbums: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasPeople: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasTags: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            city: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            state: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            country: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            make: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            model: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            lensModel: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            description: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            originalFileName: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            originalPath: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            ocr: z.ZodOptional<z.ZodObject<{
                matches: z.ZodString;
            }, z.z.core.$strip>>;
            rating: z.ZodOptional<z.ZodObject<{
                lt: z.ZodOptional<z.ZodNumber>;
                lte: z.ZodOptional<z.ZodNumber>;
                gt: z.ZodOptional<z.ZodNumber>;
                gte: z.ZodOptional<z.ZodNumber>;
                in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.z.core.$strip>>;
            fileSizeInBytes: z.ZodOptional<z.ZodObject<{
                lt: z.ZodOptional<z.ZodNumber>;
                lte: z.ZodOptional<z.ZodNumber>;
                gt: z.ZodOptional<z.ZodNumber>;
                gte: z.ZodOptional<z.ZodNumber>;
                in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                eq: z.ZodOptional<z.ZodNumber>;
                ne: z.ZodOptional<z.ZodNumber>;
            }, z.z.core.$strip>>;
            takenAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            createdAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            updatedAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            trashedAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            }, z.z.core.$strip>>;
            personIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            tagIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            albumIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            checksum: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodString>;
                ne: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>;
            encodedVideoPath: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodString>;
                ne: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>;
        }, z.z.core.$strict>>>;
    }, z.z.core.$strict>>;
}, z.z.core.$strip>, false>;
export declare class StatisticsSearchDto extends StatisticsSearchDto_base {
}
declare const SmartSearchDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    libraryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    type: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
    isEncoded: z.ZodOptional<z.ZodBoolean>;
    isFavorite: z.ZodOptional<z.ZodBoolean>;
    isMotion: z.ZodOptional<z.ZodBoolean>;
    isOffline: z.ZodOptional<z.ZodBoolean>;
    visibility: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
    createdBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    createdAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    updatedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    trashedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    takenAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    city: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    state: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    country: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    make: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    lensModel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    isNotInAlbum: z.ZodOptional<z.ZodBoolean>;
    personIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    tagIds: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodUUID>>>;
    albumIds: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
    rating: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    ocr: z.ZodOptional<z.ZodString>;
    withDeleted: z.ZodOptional<z.ZodBoolean>;
    withExif: z.ZodOptional<z.ZodBoolean>;
    size: z.ZodDefault<z.ZodInt>;
    query: z.ZodOptional<z.ZodString>;
    queryAssetId: z.ZodOptional<z.ZodUUID>;
    language: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodInt>;
    filter: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodUUID>;
            ne: z.ZodOptional<z.ZodUUID>;
        }, z.z.core.$strip>>;
        libraryId: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        type: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
        }, z.z.core.$strip>>;
        visibility: z.ZodOptional<z.ZodObject<{
            eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
            in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
        }, z.z.core.$strip>>;
        isFavorite: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isMotion: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isOffline: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        isEncoded: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasAlbums: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasPeople: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        hasTags: z.ZodOptional<z.ZodObject<{
            eq: z.ZodBoolean;
        }, z.z.core.$strip>>;
        city: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        state: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        country: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        make: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        model: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        lensModel: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        description: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalFileName: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        originalPath: z.ZodOptional<z.ZodObject<{
            like: z.ZodOptional<z.ZodString>;
            notLike: z.ZodOptional<z.ZodString>;
            startsWith: z.ZodOptional<z.ZodString>;
            endsWith: z.ZodOptional<z.ZodString>;
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.z.core.$strip>>;
        ocr: z.ZodOptional<z.ZodObject<{
            matches: z.ZodString;
        }, z.z.core.$strip>>;
        rating: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.z.core.$strip>>;
        fileSizeInBytes: z.ZodOptional<z.ZodObject<{
            lt: z.ZodOptional<z.ZodNumber>;
            lte: z.ZodOptional<z.ZodNumber>;
            gt: z.ZodOptional<z.ZodNumber>;
            gte: z.ZodOptional<z.ZodNumber>;
            in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            eq: z.ZodOptional<z.ZodNumber>;
            ne: z.ZodOptional<z.ZodNumber>;
        }, z.z.core.$strip>>;
        takenAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        createdAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        updatedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
        }, z.z.core.$strip>>;
        trashedAt: z.ZodOptional<z.ZodObject<{
            gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
        }, z.z.core.$strip>>;
        personIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        tagIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        albumIds: z.ZodOptional<z.ZodObject<{
            any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
        }, z.z.core.$strip>>;
        checksum: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        encodedVideoPath: z.ZodOptional<z.ZodObject<{
            in: z.ZodOptional<z.ZodArray<z.ZodString>>;
            notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
            eq: z.ZodOptional<z.ZodString>;
            ne: z.ZodOptional<z.ZodString>;
        }, z.z.core.$strip>>;
        or: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodUUID>;
                ne: z.ZodOptional<z.ZodUUID>;
            }, z.z.core.$strip>>;
            libraryId: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            type: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
                ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetType>>;
                in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetType>>>;
            }, z.z.core.$strip>>;
            visibility: z.ZodOptional<z.ZodObject<{
                eq: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
                ne: z.ZodOptional<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>;
                in: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof import("../enum.js").AssetVisibility>>>;
            }, z.z.core.$strip>>;
            isFavorite: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isMotion: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isOffline: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            isEncoded: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasAlbums: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasPeople: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            hasTags: z.ZodOptional<z.ZodObject<{
                eq: z.ZodBoolean;
            }, z.z.core.$strip>>;
            city: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            state: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            country: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            make: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            model: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            lensModel: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            description: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            originalFileName: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            originalPath: z.ZodOptional<z.ZodObject<{
                like: z.ZodOptional<z.ZodString>;
                notLike: z.ZodOptional<z.ZodString>;
                startsWith: z.ZodOptional<z.ZodString>;
                endsWith: z.ZodOptional<z.ZodString>;
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.z.core.$strip>>;
            ocr: z.ZodOptional<z.ZodObject<{
                matches: z.ZodString;
            }, z.z.core.$strip>>;
            rating: z.ZodOptional<z.ZodObject<{
                lt: z.ZodOptional<z.ZodNumber>;
                lte: z.ZodOptional<z.ZodNumber>;
                gt: z.ZodOptional<z.ZodNumber>;
                gte: z.ZodOptional<z.ZodNumber>;
                in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            }, z.z.core.$strip>>;
            fileSizeInBytes: z.ZodOptional<z.ZodObject<{
                lt: z.ZodOptional<z.ZodNumber>;
                lte: z.ZodOptional<z.ZodNumber>;
                gt: z.ZodOptional<z.ZodNumber>;
                gte: z.ZodOptional<z.ZodNumber>;
                in: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
                eq: z.ZodOptional<z.ZodNumber>;
                ne: z.ZodOptional<z.ZodNumber>;
            }, z.z.core.$strip>>;
            takenAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            createdAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            updatedAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                ne: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
            }, z.z.core.$strip>>;
            trashedAt: z.ZodOptional<z.ZodObject<{
                gt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                gte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lt: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                lte: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
                eq: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
                ne: z.ZodOptional<z.ZodNullable<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>>;
            }, z.z.core.$strip>>;
            personIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            tagIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            albumIds: z.ZodOptional<z.ZodObject<{
                any: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                all: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                none: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            }, z.z.core.$strip>>;
            checksum: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodString>;
                ne: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>;
            encodedVideoPath: z.ZodOptional<z.ZodObject<{
                in: z.ZodOptional<z.ZodArray<z.ZodString>>;
                notIn: z.ZodOptional<z.ZodArray<z.ZodString>>;
                eq: z.ZodOptional<z.ZodString>;
                ne: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>;
        }, z.z.core.$strict>>>;
    }, z.z.core.$strict>>;
}, z.z.core.$strip>, false>;
export declare class SmartSearchDto extends SmartSearchDto_base {
}
declare const SearchPlacesDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodString;
}, z.z.core.$strip>, false>;
export declare class SearchPlacesDto extends SearchPlacesDto_base {
}
declare const SearchPeopleDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodString;
    withHidden: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
}, z.z.core.$strip>, false>;
export declare class SearchPeopleDto extends SearchPeopleDto_base {
}
declare const PlacesResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    name: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    admin1name: z.ZodOptional<z.ZodString>;
    admin2name: z.ZodOptional<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class PlacesResponseDto extends PlacesResponseDto_base {
}
declare const SearchSuggestionRequestDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    type: z.ZodEnum<typeof SearchSuggestionType>;
    country: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodString>;
    make: z.ZodOptional<z.ZodString>;
    model: z.ZodOptional<z.ZodString>;
    lensModel: z.ZodOptional<z.ZodString>;
    includeNull: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
}, z.z.core.$strip>, false>;
export declare class SearchSuggestionRequestDto extends SearchSuggestionRequestDto_base {
}
export declare function mapPlaces(place: Place): PlacesResponseDto;
declare const SearchResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    albums: z.ZodObject<{
        total: z.ZodInt;
        count: z.ZodInt;
        items: z.ZodArray<z.ZodObject<{
            id: z.ZodUUID;
            albumName: z.ZodString;
            description: z.ZodString;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
            albumThumbnailAssetId: z.ZodNullable<z.ZodUUID>;
            shared: z.ZodBoolean;
            albumUsers: z.ZodArray<z.ZodObject<{
                user: z.ZodObject<{
                    id: z.ZodUUID;
                    name: z.ZodString;
                    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                    profileImagePath: z.ZodString;
                    avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                    profileChangedAt: z.ZodString;
                }, z.z.core.$strip>;
                role: z.ZodEnum<typeof import("../enum.js").AlbumUserRole>;
            }, z.z.core.$strip>>;
            hasSharedLink: z.ZodBoolean;
            assetCount: z.ZodInt;
            lastModifiedAssetTimestamp: z.ZodOptional<z.ZodString>;
            startDate: z.ZodOptional<z.ZodString>;
            endDate: z.ZodOptional<z.ZodString>;
            isActivityEnabled: z.ZodBoolean;
            order: z.ZodOptional<z.ZodEnum<typeof AssetOrder>>;
            contributorCounts: z.ZodOptional<z.ZodArray<z.ZodObject<{
                userId: z.ZodUUID;
                assetCount: z.ZodInt;
            }, z.z.core.$strip>>>;
        }, z.z.core.$strip>>;
        facets: z.ZodArray<z.ZodObject<{
            fieldName: z.ZodString;
            counts: z.ZodArray<z.ZodObject<{
                count: z.ZodInt;
                value: z.ZodString;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    assets: z.ZodObject<{
        total: z.ZodInt;
        count: z.ZodInt;
        items: z.ZodArray<z.ZodObject<{
            id: z.ZodUUID;
            type: z.ZodEnum<typeof import("../enum.js").AssetType>;
            thumbhash: z.ZodNullable<z.ZodString>;
            originalMimeType: z.ZodOptional<z.ZodString>;
            localDateTime: z.ZodString;
            duration: z.ZodNullable<z.ZodInt32>;
            livePhotoVideoId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            hasMetadata: z.ZodBoolean;
            width: z.ZodNullable<z.ZodInt>;
            height: z.ZodNullable<z.ZodInt>;
            createdAt: z.ZodString;
            ownerId: z.ZodUUID;
            owner: z.ZodOptional<z.ZodObject<{
                id: z.ZodUUID;
                name: z.ZodString;
                email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                profileImagePath: z.ZodString;
                avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                profileChangedAt: z.ZodString;
            }, z.z.core.$strip>>;
            libraryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            originalPath: z.ZodString;
            originalFileName: z.ZodString;
            fileCreatedAt: z.ZodString;
            fileModifiedAt: z.ZodString;
            updatedAt: z.ZodString;
            isFavorite: z.ZodBoolean;
            isArchived: z.ZodBoolean;
            isTrashed: z.ZodBoolean;
            isOffline: z.ZodBoolean;
            visibility: z.ZodEnum<typeof import("../enum.js").AssetVisibility>;
            exifInfo: z.ZodOptional<z.ZodObject<{
                make: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                model: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                exifImageWidth: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
                exifImageHeight: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
                fileSizeInByte: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
                orientation: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                dateTimeOriginal: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                modifyDate: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                timeZone: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                lensModel: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                fNumber: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
                focalLength: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
                iso: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
                exposureTime: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                latitude: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
                longitude: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
                city: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                state: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                country: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                description: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                projectionType: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                rating: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
            }, z.z.core.$strip>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodUUID;
                parentId: z.ZodOptional<z.ZodString>;
                name: z.ZodString;
                value: z.ZodString;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                color: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>>;
            people: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodUUID;
                name: z.ZodString;
                birthDate: z.ZodNullable<z.ZodString>;
                thumbnailPath: z.ZodString;
                isHidden: z.ZodBoolean;
                updatedAt: z.ZodOptional<z.ZodString>;
                isFavorite: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
                otherPeople: z.ZodArray<z.ZodObject<{
                    sharedById: z.ZodUUID;
                    name: z.ZodString;
                    birthDate: z.ZodNullable<z.ZodString>;
                    role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
                }, z.z.core.$strip>>;
                sharedBy: z.ZodArray<z.ZodObject<{
                    id: z.ZodUUID;
                    name: z.ZodString;
                    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                    profileImagePath: z.ZodString;
                    avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                    profileChangedAt: z.ZodString;
                    role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
                }, z.z.core.$strip>>;
                sharedWith: z.ZodArray<z.ZodObject<{
                    id: z.ZodUUID;
                    name: z.ZodString;
                    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                    profileImagePath: z.ZodString;
                    avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                    profileChangedAt: z.ZodString;
                    role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>>>;
            checksum: z.ZodString;
            stack: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodUUID;
                primaryAssetId: z.ZodUUID;
                assetCount: z.ZodInt;
            }, z.z.core.$strip>>>;
            duplicateId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            resized: z.ZodOptional<z.ZodBoolean>;
            isEdited: z.ZodBoolean;
        }, z.z.core.$strip>>;
        facets: z.ZodArray<z.ZodObject<{
            fieldName: z.ZodString;
            counts: z.ZodArray<z.ZodObject<{
                count: z.ZodInt;
                value: z.ZodString;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>>;
        nextPage: z.ZodNullable<z.ZodString>;
        nextCursor: z.ZodNullable<z.ZodString>;
    }, z.z.core.$strip>;
}, z.z.core.$strip>, false>;
export declare class SearchResponseDto extends SearchResponseDto_base {
}
declare const SearchStatisticsResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    total: z.ZodInt;
}, z.z.core.$strip>, false>;
export declare class SearchStatisticsResponseDto extends SearchStatisticsResponseDto_base {
}
declare const SearchExploreResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    fieldName: z.ZodString;
    items: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        data: z.ZodObject<{
            id: z.ZodUUID;
            type: z.ZodEnum<typeof import("../enum.js").AssetType>;
            thumbhash: z.ZodNullable<z.ZodString>;
            originalMimeType: z.ZodOptional<z.ZodString>;
            localDateTime: z.ZodString;
            duration: z.ZodNullable<z.ZodInt32>;
            livePhotoVideoId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            hasMetadata: z.ZodBoolean;
            width: z.ZodNullable<z.ZodInt>;
            height: z.ZodNullable<z.ZodInt>;
            createdAt: z.ZodString;
            ownerId: z.ZodUUID;
            owner: z.ZodOptional<z.ZodObject<{
                id: z.ZodUUID;
                name: z.ZodString;
                email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                profileImagePath: z.ZodString;
                avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                profileChangedAt: z.ZodString;
            }, z.z.core.$strip>>;
            libraryId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            originalPath: z.ZodString;
            originalFileName: z.ZodString;
            fileCreatedAt: z.ZodString;
            fileModifiedAt: z.ZodString;
            updatedAt: z.ZodString;
            isFavorite: z.ZodBoolean;
            isArchived: z.ZodBoolean;
            isTrashed: z.ZodBoolean;
            isOffline: z.ZodBoolean;
            visibility: z.ZodEnum<typeof import("../enum.js").AssetVisibility>;
            exifInfo: z.ZodOptional<z.ZodObject<{
                make: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                model: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                exifImageWidth: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
                exifImageHeight: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
                fileSizeInByte: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
                orientation: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                dateTimeOriginal: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                modifyDate: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                timeZone: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                lensModel: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                fNumber: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
                focalLength: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
                iso: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
                exposureTime: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                latitude: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
                longitude: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodNumber>>>;
                city: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                state: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                country: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                description: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                projectionType: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodString>>>;
                rating: z.ZodDefault<z.ZodOptional<z.ZodNullable<z.ZodInt>>>;
            }, z.z.core.$strip>>;
            tags: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodUUID;
                parentId: z.ZodOptional<z.ZodString>;
                name: z.ZodString;
                value: z.ZodString;
                createdAt: z.ZodString;
                updatedAt: z.ZodString;
                color: z.ZodOptional<z.ZodString>;
            }, z.z.core.$strip>>>;
            people: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodUUID;
                name: z.ZodString;
                birthDate: z.ZodNullable<z.ZodString>;
                thumbnailPath: z.ZodString;
                isHidden: z.ZodBoolean;
                updatedAt: z.ZodOptional<z.ZodString>;
                isFavorite: z.ZodOptional<z.ZodBoolean>;
                color: z.ZodOptional<z.ZodString>;
                otherPeople: z.ZodArray<z.ZodObject<{
                    sharedById: z.ZodUUID;
                    name: z.ZodString;
                    birthDate: z.ZodNullable<z.ZodString>;
                    role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
                }, z.z.core.$strip>>;
                sharedBy: z.ZodArray<z.ZodObject<{
                    id: z.ZodUUID;
                    name: z.ZodString;
                    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                    profileImagePath: z.ZodString;
                    avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                    profileChangedAt: z.ZodString;
                    role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
                }, z.z.core.$strip>>;
                sharedWith: z.ZodArray<z.ZodObject<{
                    id: z.ZodUUID;
                    name: z.ZodString;
                    email: z.ZodPipe<z.ZodEmail, z.ZodTransform<string, string>>;
                    profileImagePath: z.ZodString;
                    avatarColor: z.ZodEnum<typeof import("../enum.js").UserAvatarColor>;
                    profileChangedAt: z.ZodString;
                    role: z.ZodEnum<typeof import("./person.dto.js").PersonUserRole>;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>>>;
            checksum: z.ZodString;
            stack: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                id: z.ZodUUID;
                primaryAssetId: z.ZodUUID;
                assetCount: z.ZodInt;
            }, z.z.core.$strip>>>;
            duplicateId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            resized: z.ZodOptional<z.ZodBoolean>;
            isEdited: z.ZodBoolean;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>, false>;
export declare class SearchExploreResponseDto extends SearchExploreResponseDto_base {
}
export {};
