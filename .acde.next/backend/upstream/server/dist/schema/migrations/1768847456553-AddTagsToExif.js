import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "asset_exif" ADD "tags" character varying[];`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "asset_exif" DROP COLUMN "tags";`.execute(db);
}
//# sourceMappingURL=1768847456553-AddTagsToExif.js.map