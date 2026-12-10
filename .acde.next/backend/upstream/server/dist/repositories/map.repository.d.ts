import { Kysely } from 'kysely';
import { ConfigRepository } from "./config.repository.js";
import { LoggingRepository } from "./logging.repository.js";
import { SystemMetadataRepository } from "./system-metadata.repository.js";
import { DB } from "../schema/index.js";
import { GeodataPlacesTable } from "../schema/tables/geodata-places.table.js";
import { NaturalEarthCountriesTable } from "../schema/tables/natural-earth-countries.table.js";
export interface MapMarkerSearchOptions {
    isArchived?: boolean;
    isFavorite?: boolean;
    fileCreatedBefore?: Date;
    fileCreatedAfter?: Date;
}
export interface GeoPoint {
    latitude: number;
    longitude: number;
}
export interface ReverseGeocodeResult {
    country: string | null;
    state: string | null;
    city: string | null;
}
interface MapDB extends DB {
    geodata_places_tmp: GeodataPlacesTable;
    naturalearth_countries_tmp: NaturalEarthCountriesTable;
}
export declare class MapRepository {
    private configRepository;
    private metadataRepository;
    private logger;
    private db;
    private countryNames?;
    constructor(configRepository: ConfigRepository, metadataRepository: SystemMetadataRepository, logger: LoggingRepository, db: Kysely<MapDB>);
    init(): Promise<void>;
    getAlbumMapMarkers(albumId: string): Promise<{
        id: string;
        city: string | null;
        state: string | null;
        country: string | null;
        lat: number;
        lon: number;
    }[]>;
    getMapMarkers(authUserId: string, ownerIds: string[], albumIds: string[], { isArchived, isFavorite, fileCreatedAfter, fileCreatedBefore }?: MapMarkerSearchOptions): Promise<{
        id: string;
        city: string | null;
        state: string | null;
        country: string | null;
        lat: number;
        lon: number;
    }[]>;
    private mapMarkersQuery;
    reverseGeocode(point: GeoPoint): Promise<ReverseGeocodeResult>;
    private loadCountryNames;
    private readCountryNames;
    private importNaturalEarthCountries;
    private importGeodata;
    private loadCities500;
    private loadAdmin;
    private createGeodataIndices;
}
export {};
