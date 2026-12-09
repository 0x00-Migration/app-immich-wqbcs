import { sql } from 'kysely';
export async function up(db) {
    await sql `DELETE FROM session_sync_checkpoint WHERE type = 'AssetOcrV1'`.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1786972746372-AssetOcrSyncReset.js.map