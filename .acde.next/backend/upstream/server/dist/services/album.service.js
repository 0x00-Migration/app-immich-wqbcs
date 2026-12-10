var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { mapAlbum, } from "../dtos/album.dto.js";
import { BulkIdErrorReason } from "../dtos/asset-ids.response.dto.js";
import { isMetadataHidden } from "../dtos/auth.dto.js";
import { AlbumUserRole, Permission } from "../enum.js";
import { BaseService } from "./base.service.js";
import { addAssets, removeAssets } from "../utils/asset.util.js";
import { asDateTimeString } from "../utils/date.js";
import { findOrFail } from "../utils/misc.js";
import { getPreferences } from "../utils/preferences.js";
const mapAlbumMetadata = (metadata) => ({
    startDate: asDateTimeString(metadata?.startDate ?? undefined),
    endDate: asDateTimeString(metadata?.endDate ?? undefined),
    assetCount: metadata?.assetCount ?? 0,
    lastModifiedAssetTimestamp: asDateTimeString(metadata?.lastModifiedAssetTimestamp ?? undefined),
});
let AlbumService = class AlbumService extends BaseService {
    async getStatistics(auth) {
        const [owned, shared, notShared] = await Promise.all([
            this.albumRepository.getAll(auth.user.id, { isOwned: true }),
            this.albumRepository.getAll(auth.user.id, { isShared: true }),
            this.albumRepository.getAll(auth.user.id, { isOwned: true, isShared: false }),
        ]);
        return {
            owned: owned.length,
            shared: shared.length,
            notShared: notShared.length,
        };
    }
    async getAll({ user: { id: ownerId } }, { assetId, ...rest }) {
        await this.albumRepository.updateThumbnails();
        const albums = assetId
            ? await this.albumRepository.getByAssetId(ownerId, assetId)
            : await this.albumRepository.getAll(ownerId, rest);
        if (albums.length === 0) {
            return [];
        }
        const results = await this.albumRepository.getMetadataForIds(albums.map((album) => album.id));
        const albumMetadata = {};
        for (const metadata of results) {
            albumMetadata[metadata.albumId] = metadata;
        }
        return albums.map((album) => ({
            ...mapAlbum(album),
            sharedLinks: undefined,
            ...mapAlbumMetadata(albumMetadata[album.id]),
        }));
    }
    async get(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AlbumRead, ids: [id] });
        await this.albumRepository.updateThumbnails();
        const album = await this.findOrFail(id, auth.user.id);
        const hasSharedUsers = album.albumUsers && album.albumUsers.length > 1;
        const hasSharedLink = album.sharedLinks && album.sharedLinks.length > 0;
        const isShared = hasSharedUsers || hasSharedLink;
        return {
            ...(await this.mapWithMetadata(album, auth)),
            contributorCounts: isShared && !auth.sharedLink ? await this.albumRepository.getContributorCounts(album.id) : undefined,
        };
    }
    async getMapMarkers(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AlbumRead, ids: [id] });
        if (isMetadataHidden(auth)) {
            return [];
        }
        return this.mapRepository.getAlbumMapMarkers(id);
    }
    async create(auth, dto) {
        const albumUsers = (dto.albumUsers || []).filter(({ userId }) => userId !== auth.user.id);
        for (const { userId } of albumUsers) {
            const exists = await this.userRepository.get(userId, {});
            if (!exists) {
                this.logger.debug('Album creation failed: user not found');
                throw new BadRequestException('Invalid user');
            }
        }
        const allowedAssetIdsSet = await this.checkAccess({
            auth,
            permission: Permission.AssetShare,
            ids: dto.assetIds || [],
        });
        const assetIds = [...allowedAssetIdsSet].map((id) => id);
        const userMetadata = await this.userRepository.getMetadata(auth.user.id);
        const album = await this.albumRepository.create({
            albumName: dto.albumName,
            description: dto.description,
            albumThumbnailAssetId: assetIds[0] || null,
            order: getPreferences(userMetadata).albums.defaultAssetOrder,
        }, assetIds, [{ userId: auth.user.id, role: AlbumUserRole.Owner }, ...albumUsers], auth.user.id);
        for (const { userId } of albumUsers) {
            await this.eventRepository.emit('AlbumInvite', { id: album.id, userId, senderName: auth.user.name });
        }
        return this.mapWithMetadata(album);
    }
    async update(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.AlbumUpdate, ids: [id] });
        const album = await this.findOrFail(id, auth.user.id);
        if (dto.albumThumbnailAssetId) {
            const results = await this.albumRepository.getAssetIds(id, [dto.albumThumbnailAssetId]);
            if (results.size === 0) {
                throw new BadRequestException('Invalid album thumbnail');
            }
        }
        const updatedAlbum = await this.albumRepository.update(album.id, {
            id: album.id,
            albumName: dto.albumName,
            description: dto.description,
            albumThumbnailAssetId: dto.albumThumbnailAssetId,
            isActivityEnabled: dto.isActivityEnabled,
            order: dto.order,
        }, auth.user.id);
        return this.mapWithMetadata(updatedAlbum);
    }
    async delete(auth, id) {
        await this.requireAccess({ auth, permission: Permission.AlbumDelete, ids: [id] });
        await this.albumRepository.delete(id);
    }
    async addAssets(auth, id, dto) {
        const album = await this.findOrFail(id, auth.user.id);
        await this.requireAccess({ auth, permission: Permission.AlbumAssetCreate, ids: [id] });
        const results = await addAssets(auth, { access: this.accessRepository, bulk: this.albumRepository }, { parentId: id, assetIds: dto.ids, permission: Permission.AssetShare });
        const { id: firstNewAssetId } = results.find(({ success }) => success) || {};
        if (firstNewAssetId) {
            await this.albumRepository.update(id, {
                id,
                updatedAt: new Date(),
                albumThumbnailAssetId: album.albumThumbnailAssetId ?? firstNewAssetId,
            }, auth.user.id);
            const userIds = album.albumUsers.map(({ user }) => user.id);
            const recipientIds = userIds.filter((userId) => userId !== auth.user.id);
            await this.eventRepository.emit('AlbumUpdate', { id, userIds, recipientIds });
        }
        return results;
    }
    async addAssetsToAlbums(auth, dto) {
        const results = {
            success: false,
            error: BulkIdErrorReason.DUPLICATE,
        };
        const allowedAlbumIds = await this.checkAccess({
            auth,
            permission: Permission.AlbumAssetCreate,
            ids: dto.albumIds,
        });
        if (allowedAlbumIds.size === 0) {
            results.error = BulkIdErrorReason.NO_PERMISSION;
            return results;
        }
        const allowedAssetIds = await this.checkAccess({ auth, permission: Permission.AssetShare, ids: dto.assetIds });
        if (allowedAssetIds.size === 0) {
            results.error = BulkIdErrorReason.NO_PERMISSION;
            return results;
        }
        const albumAssetValues = [];
        const events = [];
        for (const albumId of allowedAlbumIds) {
            const existingAssetIds = await this.albumRepository.getAssetIds(albumId, [...allowedAssetIds]);
            const notPresentAssetIds = [...allowedAssetIds.difference(existingAssetIds)];
            if (notPresentAssetIds.length === 0) {
                continue;
            }
            const album = await this.findOrFail(albumId, auth.user.id);
            results.error = undefined;
            results.success = true;
            for (const assetId of notPresentAssetIds) {
                albumAssetValues.push({ albumId, assetId });
            }
            await this.albumRepository.update(albumId, {
                id: albumId,
                updatedAt: new Date(),
                albumThumbnailAssetId: album.albumThumbnailAssetId ?? notPresentAssetIds[0],
            }, auth.user.id);
            const userIds = album.albumUsers.map(({ user }) => user.id);
            const recipientIds = userIds.filter((userId) => userId !== auth.user.id);
            events.push({ id: albumId, userIds, recipientIds });
        }
        await this.albumRepository.addAssetIdsToAlbums(albumAssetValues);
        for (const event of events) {
            await this.eventRepository.emit('AlbumUpdate', event);
        }
        return results;
    }
    async removeAssets(auth, id, dto) {
        await this.requireAccess({ auth, permission: Permission.AlbumAssetDelete, ids: [id] });
        const album = await this.findOrFail(id, auth.user.id);
        const results = await removeAssets(auth, { access: this.accessRepository, bulk: this.albumRepository }, { parentId: id, assetIds: dto.ids, canAlwaysRemove: Permission.AlbumDelete });
        const removedIds = results.filter(({ success }) => success).map(({ id }) => id);
        if (removedIds.length > 0) {
            if (album.albumThumbnailAssetId && removedIds.includes(album.albumThumbnailAssetId)) {
                await this.albumRepository.updateThumbnails();
            }
            await this.eventRepository.emit('AlbumUpdate', {
                id,
                userIds: album.albumUsers.map(({ user }) => user.id),
                recipientIds: [],
            });
        }
        return results;
    }
    async addUsers(auth, id, { albumUsers }) {
        await this.requireAccess({ auth, permission: Permission.AlbumShare, ids: [id] });
        const album = await this.findOrFail(id, auth.user.id);
        for (const { userId, role } of albumUsers) {
            if (role === AlbumUserRole.Owner) {
                throw new BadRequestException('Cannot add another owner');
            }
            const exists = album.albumUsers.some(({ user: { id } }) => id === userId);
            if (exists) {
                continue;
            }
            const user = await this.userRepository.get(userId, {});
            if (!user) {
                this.logger.debug('Adding user to album failed: user not found');
                throw new BadRequestException('Invalid user');
            }
            await this.albumUserRepository.create({ userId, albumId: id, role });
            await this.eventRepository.emit('AlbumInvite', { id, userId, senderName: auth.user.name });
        }
        return this.mapWithMetadata(await this.findOrFail(id, auth.user.id));
    }
    async removeUser(auth, id, userId) {
        if (userId === 'me') {
            userId = auth.user.id;
        }
        const album = await this.findOrFail(id, auth.user.id);
        const exists = album.albumUsers.find(({ user: { id } }) => id === userId);
        if (!exists) {
            throw new BadRequestException('Album not shared with user');
        }
        if (exists.role === AlbumUserRole.Owner &&
            album.albumUsers.filter(({ role }) => role === AlbumUserRole.Owner).length === 1) {
            throw new BadRequestException('Cannot remove the last album owner');
        }
        if (auth.user.id !== userId) {
            await this.requireAccess({ auth, permission: Permission.AlbumShare, ids: [id] });
        }
        await this.albumUserRepository.delete({ albumId: id, userId });
    }
    async updateUser(auth, id, userId, dto) {
        await this.requireAccess({ auth, permission: Permission.AlbumShare, ids: [id] });
        const album = await this.findOrFail(id, userId);
        const owner = album.albumUsers[0];
        if (owner.user.id === userId) {
            throw new BadRequestException('User is owner');
        }
        await this.albumUserRepository.update({ albumId: id, userId }, { role: dto.role });
    }
    findOrFail(id, authUserId) {
        return findOrFail(() => this.albumRepository.getById(id, authUserId), 'Album');
    }
    async mapWithMetadata(album, auth) {
        const [metadata] = await this.albumRepository.getMetadataForIds([album.id]);
        return { ...mapAlbum(album, { auth }), ...mapAlbumMetadata(metadata) };
    }
};
AlbumService = __decorate([
    Injectable()
], AlbumService);
export { AlbumService };
//# sourceMappingURL=album.service.js.map