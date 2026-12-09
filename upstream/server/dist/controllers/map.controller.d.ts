import type { AuthDto } from "../dtos/auth.dto.js";
import { MapMarkerDto, MapMarkerResponseDto, MapReverseGeocodeDto, MapReverseGeocodeResponseDto } from "../dtos/map.dto.js";
import { MapService } from "../services/map.service.js";
export declare class MapController {
    private service;
    constructor(service: MapService);
    getMapMarkers(auth: AuthDto, options: MapMarkerDto): Promise<MapMarkerResponseDto[]>;
    reverseGeocode(dto: MapReverseGeocodeDto): Promise<MapReverseGeocodeResponseDto[]>;
}
