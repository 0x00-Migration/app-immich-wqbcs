import { sql } from 'kysely';
export async function up(db) {
    await sql `DELETE FROM session_sync_checkpoint WHERE type in ('AssetFaceV1', 'AssetFaceV2')`.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1774393726320-AssetFaceSyncReset.js.map