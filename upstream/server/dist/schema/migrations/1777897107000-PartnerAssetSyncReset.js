import { sql } from 'kysely';
export async function up(db) {
    await sql `DELETE FROM session_sync_checkpoint WHERE type in ('PartnerAssetV1', 'PartnerAssetBackfillV1')`.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1777897107000-PartnerAssetSyncReset.js.map