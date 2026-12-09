import { AssetResponseDto } from "../dtos/asset-response.dto.js";
import { AuthDto } from "../dtos/auth.dto.js";
import { PersonResponseDto } from "../dtos/person.dto.js";
import { LargeAssetSearchDto, MetadataSearchDto, PlacesResponseDto, RandomSearchDto, SearchPeopleDto, SearchPlacesDto, SearchResponseDto, SearchStatisticsResponseDto, SearchSuggestionRequestDto, SmartSearchDto, StatisticsSearchDto } from "../dtos/search.dto.js";
import { BaseService } from "./base.service.js";
export declare class SearchService extends BaseService {
    private embeddingCache;
    searchPerson(auth: AuthDto, dto: SearchPeopleDto): Promise<PersonResponseDto[]>;
    searchPlaces(dto: SearchPlacesDto): Promise<PlacesResponseDto[]>;
    getExploreData(auth: AuthDto): Promise<{
        fieldName: string;
        items: {
            value: string;
            data: AssetResponseDto;
        }[];
    }[]>;
    searchMetadata(auth: AuthDto, dto: MetadataSearchDto): Promise<SearchResponseDto>;
    searchStatistics(auth: AuthDto, dto: StatisticsSearchDto): Promise<SearchStatisticsResponseDto>;
    searchRandom(auth: AuthDto, dto: RandomSearchDto): Promise<AssetResponseDto[]>;
    searchLargeAssets(auth: AuthDto, dto: LargeAssetSearchDto): Promise<AssetResponseDto[]>;
    searchSmart(auth: AuthDto, dto: SmartSearchDto): Promise<SearchResponseDto>;
    getAssetsByCity(auth: AuthDto): Promise<AssetResponseDto[]>;
    getSearchSuggestions(auth: AuthDto, dto: SearchSuggestionRequestDto): Promise<(string | null)[]>;
    private getSuggestions;
    private searchMetadataV3;
    private searchStatisticsV3;
    private searchRandomV3;
    private searchSmartV3;
    private resolveSearchScopeV3;
    private resolveEmbedding;
    private getUserIdsToSearch;
    private mapResponse;
}
