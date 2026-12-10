import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "asset_exif" ADD "lockedProperties" character varying[];`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "asset_exif" DROP COLUMN "lockedProperties";`.execute(db);
}
//# sourceMappingURL=1764957138636-AddLockedPropertiesToAssetExif.js.map