import { AddUsersDto, AlbumResponseDto, AlbumStatisticsResponseDto, AlbumUserParamDto, AlbumsAddAssetsDto, AlbumsAddAssetsResponseDto, CreateAlbumDto, GetAlbumsDto, UpdateAlbumDto, UpdateAlbumUserDto } from "../dtos/album.dto.js";
import { BulkIdResponseDto, BulkIdsDto } from "../dtos/asset-ids.response.dto.js";
import type { AuthDto } from "../dtos/auth.dto.js";
import { MapMarkerResponseDto } from "../dtos/map.dto.js";
import { AlbumService } from "../services/album.service.js";
import { UUIDParamDto } from "../validation.js";
export declare class AlbumController {
    private service;
    constructor(service: AlbumService);
    getAllAlbums(auth: AuthDto, query: GetAlbumsDto): Promise<AlbumResponseDto[]>;
    createAlbum(auth: AuthDto, dto: CreateAlbumDto): Promise<AlbumResponseDto>;
    getAlbumStatistics(auth: AuthDto): Promise<AlbumStatisticsResponseDto>;
    getAlbumInfo(auth: AuthDto, { id }: UUIDParamDto): Promise<AlbumResponseDto>;
    updateAlbumInfo(auth: AuthDto, { id }: UUIDParamDto, dto: UpdateAlbumDto): Promise<AlbumResponseDto>;
    deleteAlbum(auth: AuthDto, { id }: UUIDParamDto): Promise<void>;
    getAlbumMapMarkers(auth: AuthDto, { id }: UUIDParamDto): Promise<MapMarkerResponseDto[]>;
    addAssetsToAlbum(auth: AuthDto, { id }: UUIDParamDto, dto: BulkIdsDto): Promise<BulkIdResponseDto[]>;
    addAssetsToAlbums(auth: AuthDto, dto: AlbumsAddAssetsDto): Promise<AlbumsAddAssetsResponseDto>;
    removeAssetFromAlbum(auth: AuthDto, dto: BulkIdsDto, { id }: UUIDParamDto): Promise<BulkIdResponseDto[]>;
    addUsersToAlbum(auth: AuthDto, { id }: UUIDParamDto, dto: AddUsersDto): Promise<AlbumResponseDto>;
    updateAlbumUser(auth: AuthDto, { id, userId }: AlbumUserParamDto, dto: UpdateAlbumUserDto): Promise<void>;
    removeUserFromAlbum(auth: AuthDto, { id, userId }: AlbumUserParamDto): Promise<void>;
}
