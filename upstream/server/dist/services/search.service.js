var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { LRUMap } from 'mnemonist';
import { mapAsset } from "../dtos/asset-response.dto.js";
import { mapPerson } from "../dtos/person.dto.js";
import { SearchSuggestionType, isFullyAlbumConfined, isNewShapeRequest, mapPlaces, } from "../dtos/search.dto.js";
import { AssetOrder, AssetVisibility, Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { requireElevatedPermission } from "../utils/access.js";
import { getMyPartnerIds } from "../utils/asset.util.js";
import { isSmartSearchEnabled } from "../utils/misc.js";
import { decodeSearchCursor, encodeSearchCursor } from "../utils/search-cursor.js";
import { applyLockedVisibilityPolicy, collectFilterIds } from "../utils/search-filter.js";
let SearchService = class SearchService extends BaseService {
    embeddingCache = new LRUMap(100);
    async searchPerson(auth, dto) {
        const people = await this.personRepository.getByName(auth.user.id, dto.name, { withHidden: dto.withHidden });
        return people.map((person) => mapPerson(person));
    }
    async searchPlaces(dto) {
        const places = await this.searchRepository.searchPlaces(dto.name);
        return places.map((place) => mapPlaces(place));
    }
    async getExploreData(auth) {
        const options = { maxFields: 12, minAssetsPerField: 5 };
        const cities = await this.assetRepository.getAssetIdByCity(auth.user.id, options);
        const cityAssets = await this.assetRepository.getByIdsWithAllRelationsButStacks(cities.items.map(({ data }) => data), auth.user.id);
        const cityItems = cityAssets.map((asset) => ({ value: asset.exifInfo.city, data: mapAsset(asset, { auth }) }));
        const recents = await this.assetRepository.getRecentlyCreatedAssetIds(auth.user.id, options.maxFields);
        const recentAssets = await this.assetRepository.getByIdsWithAllRelationsButStacks(recents.items.map((item) => item.data), auth.user.id);
        const recentItems = recentAssets.map((asset) => ({
            value: asset.createdAt.toISOString(),
            data: mapAsset(asset, { auth }),
        }));
        return [
            { fieldName: cities.fieldName, items: cityItems },
            { fieldName: recents.fieldName, items: recentItems },
        ];
    }
    async searchMetadata(auth, dto) {
        if (isNewShapeRequest(dto)) {
            return this.searchMetadataV3(auth, dto);
        }
        if (dto.visibility === AssetVisibility.Locked) {
            requireElevatedPermission(auth);
        }
        let checksum;
        if (dto.checksum) {
            const encoding = dto.checksum.length === 28 ? 'base64' : 'hex';
            checksum = Buffer.from(dto.checksum, encoding);
        }
        let userIds;
        if (dto.albumIds && dto.albumIds.length > 0) {
            await this.requireAccess({ auth, ids: dto.albumIds, permission: Permission.AlbumRead });
        }
        else if (auth.sharedLink) {
            throw new BadRequestException('Shared link access is only allowed in combination with an albumIds filter');
        }
        else {
            userIds = await this.getUserIdsToSearch(auth, dto.visibility);
        }
        const page = dto.page ?? 1;
        const size = dto.size;
        const { hasNextPage, items } = await this.searchRepository.searchMetadata({ page, size }, {
            ...dto,
            checksum,
            visibility: dto.visibility ?? (auth.session?.hasElevatedPermission ? undefined : 'not-locked'),
            userIds,
            viewingUserId: auth.user.id,
            orderDirection: dto.order ?? AssetOrder.Desc,
        });
        return this.mapResponse(items, { auth }, { nextPage: hasNextPage ? (page + 1).toString() : null });
    }
    async searchStatistics(auth, dto) {
        if (isNewShapeRequest(dto)) {
            return this.searchStatisticsV3(auth, dto);
        }
        const userIds = await this.getUserIdsToSearch(auth, dto.visibility);
        if (dto.visibility === AssetVisibility.Locked) {
            requireElevatedPermission(auth);
        }
        return await this.searchRepository.searchStatistics({
            ...dto,
            visibility: dto.visibility ?? (auth.session?.hasElevatedPermission ? undefined : 'not-locked'),
            userIds,
            viewingUserId: auth.user.id,
        });
    }
    async searchRandom(auth, dto) {
        if (isNewShapeRequest(dto)) {
            return this.searchRandomV3(auth, dto);
        }
        if (dto.visibility === AssetVisibility.Locked) {
            requireElevatedPermission(auth);
        }
        const userIds = await this.getUserIdsToSearch(auth, dto.visibility);
        const items = await this.searchRepository.searchRandom(dto.size, {
            ...dto,
            visibility: dto.visibility ?? (auth.session?.hasElevatedPermission ? undefined : 'not-locked'),
            userIds,
            viewingUserId: auth.user.id,
        });
        return items.map((item) => mapAsset(item, { auth }));
    }
    async searchLargeAssets(auth, dto) {
        if (dto.visibility === AssetVisibility.Locked) {
            requireElevatedPermission(auth);
        }
        const userIds = await this.getUserIdsToSearch(auth, dto.visibility);
        const items = await this.searchRepository.searchLargeAssets(dto.size, {
            ...dto,
            visibility: dto.visibility ?? (auth.session?.hasElevatedPermission ? undefined : 'not-locked'),
            userIds,
            viewingUserId: auth.user.id,
        });
        return items.map((item) => mapAsset(item, { auth }));
    }
    async searchSmart(auth, dto) {
        if (isNewShapeRequest(dto)) {
            return this.searchSmartV3(auth, dto);
        }
        if (dto.visibility === AssetVisibility.Locked) {
            requireElevatedPermission(auth);
        }
        const { machineLearning } = await this.getConfig({ withCache: false });
        if (!isSmartSearchEnabled(machineLearning)) {
            throw new BadRequestException('Smart search is not enabled');
        }
        const userIds = this.getUserIdsToSearch(auth, dto.visibility);
        const embedding = await this.resolveEmbedding(auth, dto, machineLearning);
        const page = dto.page ?? 1;
        const size = dto.size;
        const { hasNextPage, items } = await this.searchRepository.searchSmart({ page, size }, {
            ...dto,
            userIds: await userIds,
            viewingUserId: auth.user.id,
            embedding,
            visibility: dto.visibility ?? (auth.session?.hasElevatedPermission ? undefined : 'not-locked'),
        });
        return this.mapResponse(items, { auth }, { nextPage: hasNextPage ? (page + 1).toString() : null });
    }
    async getAssetsByCity(auth) {
        const userIds = await this.getUserIdsToSearch(auth);
        const assets = await this.searchRepository.getAssetsByCity(userIds);
        return assets.map((asset) => mapAsset(asset));
    }
    async getSearchSuggestions(auth, dto) {
        const userIds = await this.getUserIdsToSearch(auth);
        const suggestions = await this.getSuggestions(userIds, dto);
        if (dto.includeNull) {
            suggestions.push(null);
        }
        return suggestions;
    }
    getSuggestions(userIds, dto) {
        switch (dto.type) {
            case SearchSuggestionType.COUNTRY: {
                return this.searchRepository.getCountries(userIds);
            }
            case SearchSuggestionType.STATE: {
                return this.searchRepository.getStates(userIds, dto);
            }
            case SearchSuggestionType.CITY: {
                return this.searchRepository.getCities(userIds, dto);
            }
            case SearchSuggestionType.CAMERA_MAKE: {
                return this.searchRepository.getCameraMakes(userIds, dto);
            }
            case SearchSuggestionType.CAMERA_MODEL: {
                return this.searchRepository.getCameraModels(userIds, dto);
            }
            case SearchSuggestionType.CAMERA_LENS_MODEL: {
                return this.searchRepository.getCameraLensModels(userIds, dto);
            }
            default: {
                return Promise.resolve([]);
            }
        }
    }
    async searchMetadataV3(auth, dto) {
        const { filter, scope } = await this.resolveSearchScopeV3(auth, dto);
        const { offset } = decodeSearchCursor(dto.cursor);
        const size = dto.size;
        const { hasNextPage, items } = await this.searchRepository.searchMetadataV3({ take: size, skip: offset }, {
            filter,
            withExif: dto.withExif,
            withPeople: dto.withPeople,
            withStacked: dto.withStacked,
            order: dto.orderBy,
        }, scope);
        return this.mapResponse(items, { auth }, { nextCursor: hasNextPage ? encodeSearchCursor(offset + size) : null });
    }
    async searchStatisticsV3(auth, dto) {
        const { filter, scope } = await this.resolveSearchScopeV3(auth, dto);
        return this.searchRepository.searchStatisticsV3({ filter }, scope);
    }
    async searchRandomV3(auth, dto) {
        const { filter, scope } = await this.resolveSearchScopeV3(auth, dto);
        const items = await this.searchRepository.searchRandomV3(dto.size, {
            filter,
            withExif: dto.withExif,
            withPeople: dto.withPeople,
            withStacked: dto.withStacked,
        }, scope);
        return items.map((item) => mapAsset(item, { auth }));
    }
    async searchSmartV3(auth, dto) {
        const { machineLearning } = await this.getConfig({ withCache: false });
        if (!isSmartSearchEnabled(machineLearning)) {
            throw new BadRequestException('Smart search is not enabled');
        }
        const [{ filter, scope }, embedding] = await Promise.all([
            this.resolveSearchScopeV3(auth, dto),
            this.resolveEmbedding(auth, dto, machineLearning),
        ]);
        const { items } = await this.searchRepository.searchSmartV3({ take: dto.size }, { filter, withExif: dto.withExif, embedding }, scope);
        return this.mapResponse(items, { auth });
    }
    async resolveSearchScopeV3(auth, dto) {
        const filter = dto.filter ?? {};
        const effectiveFilter = applyLockedVisibilityPolicy(auth, filter);
        const fullyConfined = isFullyAlbumConfined(filter);
        if (auth.sharedLink && !fullyConfined) {
            throw new BadRequestException('Shared link access is only allowed in combination with an albumIds filter');
        }
        const albumIds = collectFilterIds(filter, 'albumIds');
        const [userIds] = await Promise.all([
            fullyConfined ? [auth.user.id] : this.getUserIdsToSearch(auth),
            albumIds.length > 0 ? this.requireAccess({ auth, ids: albumIds, permission: Permission.AlbumRead }) : undefined,
        ]);
        return { filter: effectiveFilter, scope: { userIds, lockedOwnerId: auth.user.id, viewingUserId: auth.user.id } };
    }
    async resolveEmbedding(auth, dto, machineLearning) {
        if (dto.query) {
            const key = machineLearning.clip.modelName + dto.query + dto.language;
            let embedding = this.embeddingCache.get(key);
            if (!embedding) {
                embedding = await this.machineLearningRepository.encodeText(dto.query, {
                    modelName: machineLearning.clip.modelName,
                    language: dto.language,
                });
                this.embeddingCache.set(key, embedding);
            }
            return embedding;
        }
        if (dto.queryAssetId) {
            await this.requireAccess({ auth, permission: Permission.AssetRead, ids: [dto.queryAssetId] });
            const getEmbeddingResponse = await this.searchRepository.getEmbedding(dto.queryAssetId);
            const assetEmbedding = getEmbeddingResponse?.embedding;
            if (!assetEmbedding) {
                throw new BadRequestException(`Asset ${dto.queryAssetId} has no embedding`);
            }
            return assetEmbedding;
        }
        throw new BadRequestException('Either `query` or `queryAssetId` must be set');
    }
    async getUserIdsToSearch(auth, visibility) {
        if (visibility === AssetVisibility.Locked) {
            return [auth.user.id];
        }
        const partnerIds = await getMyPartnerIds({
            userId: auth.user.id,
            repository: this.partnerRepository,
            timelineEnabled: true,
        });
        return [auth.user.id, ...partnerIds];
    }
    mapResponse(assets, options, page = {}) {
        return {
            albums: { total: 0, count: 0, items: [], facets: [] },
            assets: {
                total: assets.length,
                count: assets.length,
                items: assets.map((asset) => mapAsset(asset, options)),
                facets: [],
                nextPage: page.nextPage ?? null,
                nextCursor: page.nextCursor ?? null,
            },
        };
    }
};
SearchService = __decorate([
    Injectable()
], SearchService);
export { SearchService };
//# sourceMappingURL=search.service.js.map