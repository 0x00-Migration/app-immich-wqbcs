import { sql } from 'kysely';
export async function up(db) {
    await sql `UPDATE "asset_exif" SET "rating" = NULL WHERE "rating" = 0;`.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1771535611395-ConvertRating0ToNull.js.map