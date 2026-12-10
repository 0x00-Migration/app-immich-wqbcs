import { type Timestamp } from '@immich/sql-tools';
export declare class GeodataPlacesTable {
    id: number;
    name: string;
    longitude: number;
    latitude: number;
    countryCode: string;
    admin1Code: string | null;
    admin2Code: string | null;
    modificationDate: Timestamp;
    admin1Name: string | null;
    admin2Name: string | null;
    alternateNames: string | null;
}
