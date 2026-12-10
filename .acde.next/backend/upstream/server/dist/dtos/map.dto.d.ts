import z from 'zod';
declare const MapReverseGeocodeDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    lat: z.ZodPipe<z.z.ZodCoercedNumber<unknown>, z.ZodNumber>;
    lon: z.ZodPipe<z.z.ZodCoercedNumber<unknown>, z.ZodNumber>;
}, z.z.core.$strip>, false>;
export declare class MapReverseGeocodeDto extends MapReverseGeocodeDto_base {
}
declare const MapReverseGeocodeResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    city: z.ZodNullable<z.ZodString>;
    state: z.ZodNullable<z.ZodString>;
    country: z.ZodNullable<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class MapReverseGeocodeResponseDto extends MapReverseGeocodeResponseDto_base {
}
declare const MapMarkerDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    isArchived: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    isFavorite: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    fileCreatedAfter: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    fileCreatedBefore: z.ZodOptional<z.ZodCodec<z.z.ZodISODateTime, z.ZodDate>>;
    withPartners: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
    withSharedAlbums: z.ZodOptional<z.ZodCodec<z.ZodString, z.ZodBoolean>>;
}, z.z.core.$strip>, false>;
export declare class MapMarkerDto extends MapMarkerDto_base {
}
declare const MapMarkerResponseDto_base: import("nestjs-zod").ZodDto<z.ZodObject<{
    id: z.ZodUUID;
    lat: z.ZodNumber;
    lon: z.ZodNumber;
    city: z.ZodNullable<z.ZodString>;
    state: z.ZodNullable<z.ZodString>;
    country: z.ZodNullable<z.ZodString>;
}, z.z.core.$strip>, false>;
export declare class MapMarkerResponseDto extends MapMarkerResponseDto_base {
}
export {};
