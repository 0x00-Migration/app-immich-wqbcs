import { sql } from 'kysely';
export async function up(db) {
    await sql `
    UPDATE "asset"
    SET "visibility" = 'timeline'
    WHERE "type" = 'IMAGE'
      AND "visibility" = 'hidden'
      AND "livePhotoVideoId" IS NOT NULL
  `.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1782500000000-RestoreLivePhotoStillVisibility.js.map