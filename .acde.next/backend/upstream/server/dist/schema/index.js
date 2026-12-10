var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Database, Extensions } from '@immich/sql-tools';
import { album_user_role_enum, asset_face_source_type, asset_visibility_enum, assets_status_enum, person_user_role_enum, } from "./enums.js";
import { album_user_after_insert, album_user_delete, album_user_delete_audit, asset_delete_audit, asset_face_audit, asset_metadata_audit, asset_ocr_delete_audit, f_concat_ws, f_unaccent, immich_uuid_v7, ll_to_earth_public, memory_asset_delete_audit, memory_delete_audit, partner_delete_audit, person_delete_audit, person_group_delete_audit, stack_delete_audit, updated_at, user_delete_audit, user_metadata_audit, } from "./functions.js";
import { ActivityTable } from "./tables/activity.table.js";
import { AlbumAssetAuditTable } from "./tables/album-asset-audit.table.js";
import { AlbumAssetTable } from "./tables/album-asset.table.js";
import { AlbumAuditTable } from "./tables/album-audit.table.js";
import { AlbumUserAuditTable } from "./tables/album-user-audit.table.js";
import { AlbumUserTable } from "./tables/album-user.table.js";
import { AlbumTable } from "./tables/album.table.js";
import { ApiKeyTable } from "./tables/api-key.table.js";
import { AssetAuditTable } from "./tables/asset-audit.table.js";
import { AssetEditAuditTable } from "./tables/asset-edit-audit.table.js";
import { AssetEditTable } from "./tables/asset-edit.table.js";
import { AssetExifTable } from "./tables/asset-exif.table.js";
import { AssetFaceAuditTable } from "./tables/asset-face-audit.table.js";
import { AssetFaceTable } from "./tables/asset-face.table.js";
import { AssetFileTable } from "./tables/asset-file.table.js";
import { AssetJobStatusTable } from "./tables/asset-job-status.table.js";
import { AssetMetadataAuditTable } from "./tables/asset-metadata-audit.table.js";
import { AssetMetadataTable } from "./tables/asset-metadata.table.js";
import { AssetOcrAuditTable } from "./tables/asset-ocr-audit.table.js";
import { AssetOcrTable } from "./tables/asset-ocr.table.js";
import { AssetTable } from "./tables/asset.table.js";
import { AuthChallengeTable } from "./tables/auth-challenge.table.js";
import { ClusterGroupRequestTable } from "./tables/cluster-group-request.table.js";
import { ClusterGroupTable } from "./tables/cluster-group.table.js";
import { FaceSearchTable } from "./tables/face-search.table.js";
import { GeodataPlacesTable } from "./tables/geodata-places.table.js";
import { IntegrityReportTable } from "./tables/integrity-report.table.js";
import { LibraryTable } from "./tables/library.table.js";
import { MemoryAssetAuditTable } from "./tables/memory-asset-audit.table.js";
import { MemoryAssetTable } from "./tables/memory-asset.table.js";
import { MemoryAuditTable } from "./tables/memory-audit.table.js";
import { MemoryTable } from "./tables/memory.table.js";
import { MoveTable } from "./tables/move.table.js";
import { NaturalEarthCountriesTable } from "./tables/natural-earth-countries.table.js";
import { NotificationTable } from "./tables/notification.table.js";
import { OcrSearchTable } from "./tables/ocr-search.table.js";
import { PartnerAuditTable } from "./tables/partner-audit.table.js";
import { PartnerTable } from "./tables/partner.table.js";
import { PasskeyTable } from "./tables/passkey.table.js";
import { PersonAuditTable } from "./tables/person-audit.table.js";
import { PersonGroupAuditTable } from "./tables/person-group-audit.table.js";
import { PersonGroupTable } from "./tables/person-group.table.js";
import { PersonUserTable } from "./tables/person-user.table.js";
import { PersonTable } from "./tables/person.table.js";
import { PluginMethodTable } from "./tables/plugin-method.table.js";
import { PluginTable } from "./tables/plugin.table.js";
import { SessionTable } from "./tables/session.table.js";
import { SharedLinkAssetTable } from "./tables/shared-link-asset.table.js";
import { SharedLinkTable } from "./tables/shared-link.table.js";
import { SmartSearchTable } from "./tables/smart-search.table.js";
import { StackAuditTable } from "./tables/stack-audit.table.js";
import { StackTable } from "./tables/stack.table.js";
import { SessionSyncCheckpointTable } from "./tables/sync-checkpoint.table.js";
import { SystemMetadataTable } from "./tables/system-metadata.table.js";
import { TagAssetTable } from "./tables/tag-asset.table.js";
import { TagClosureTable } from "./tables/tag-closure.table.js";
import { TagTable } from "./tables/tag.table.js";
import { UserAuditTable } from "./tables/user-audit.table.js";
import { UserMetadataAuditTable } from "./tables/user-metadata-audit.table.js";
import { UserMetadataTable } from "./tables/user-metadata.table.js";
import { UserTable } from "./tables/user.table.js";
import { VersionHistoryTable } from "./tables/version-history.table.js";
import { VideoStreamSegmentTable, VideoStreamSessionTable, VideoStreamVariantTable, } from "./tables/video-stream.table.js";
import { WorkflowStepTable } from "./tables/workflow-step.table.js";
import { WorkflowTable } from "./tables/workflow.table.js";
let ImmichDatabase = class ImmichDatabase {
    tables = [
        ActivityTable,
        AlbumAssetTable,
        AlbumAssetAuditTable,
        AlbumAuditTable,
        AlbumUserAuditTable,
        AlbumUserTable,
        AlbumTable,
        ApiKeyTable,
        AssetAuditTable,
        AssetEditTable,
        AssetEditAuditTable,
        AssetFaceTable,
        AssetFaceAuditTable,
        AssetMetadataTable,
        AssetMetadataAuditTable,
        AssetJobStatusTable,
        AssetOcrTable,
        AssetOcrAuditTable,
        AssetTable,
        AuthChallengeTable,
        AssetFileTable,
        AssetExifTable,
        ClusterGroupTable,
        ClusterGroupRequestTable,
        FaceSearchTable,
        GeodataPlacesTable,
        IntegrityReportTable,
        LibraryTable,
        MemoryTable,
        MemoryAuditTable,
        MemoryAssetTable,
        MemoryAssetAuditTable,
        MoveTable,
        NaturalEarthCountriesTable,
        NotificationTable,
        OcrSearchTable,
        PartnerAuditTable,
        PartnerTable,
        PasskeyTable,
        PersonTable,
        PersonAuditTable,
        PersonUserTable,
        PersonGroupTable,
        PersonGroupAuditTable,
        SessionTable,
        SharedLinkAssetTable,
        SharedLinkTable,
        SmartSearchTable,
        StackTable,
        StackAuditTable,
        SessionSyncCheckpointTable,
        SystemMetadataTable,
        TagTable,
        TagAssetTable,
        TagClosureTable,
        UserAuditTable,
        UserMetadataTable,
        UserMetadataAuditTable,
        UserTable,
        VersionHistoryTable,
        VideoStreamSessionTable,
        VideoStreamVariantTable,
        VideoStreamSegmentTable,
        PluginTable,
        PluginMethodTable,
        WorkflowTable,
        WorkflowStepTable,
    ];
    functions = [
        immich_uuid_v7,
        updated_at,
        f_concat_ws,
        f_unaccent,
        ll_to_earth_public,
        user_delete_audit,
        partner_delete_audit,
        asset_delete_audit,
        album_user_after_insert,
        album_user_delete_audit,
        memory_delete_audit,
        memory_asset_delete_audit,
        stack_delete_audit,
        person_delete_audit,
        person_group_delete_audit,
        user_metadata_audit,
        asset_metadata_audit,
        asset_face_audit,
        asset_ocr_delete_audit,
        album_user_delete,
    ];
    enum = [
        album_user_role_enum,
        assets_status_enum,
        asset_face_source_type,
        asset_visibility_enum,
        person_user_role_enum,
    ];
};
ImmichDatabase = __decorate([
    Extensions(['uuid-ossp', 'unaccent', 'cube', 'earthdistance', 'pg_trgm', 'plpgsql']),
    Database({ name: 'immich' })
], ImmichDatabase);
export { ImmichDatabase };
//# sourceMappingURL=index.js.map