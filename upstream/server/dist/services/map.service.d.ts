import { AuthDto } from "../dtos/auth.dto.js";
import { MapMarkerDto, MapMarkerResponseDto, MapReverseGeocodeDto } from "../dtos/map.dto.js";
import { BaseService } from "./base.service.js";
export declare class MapService extends BaseService {
    getMapMarkers(auth: AuthDto, options: MapMarkerDto): Promise<MapMarkerResponseDto[]>;
    reverseGeocode(dto: MapReverseGeocodeDto): Promise<import("../repositories/map.repository.js").ReverseGeocodeResult[]>;
}
