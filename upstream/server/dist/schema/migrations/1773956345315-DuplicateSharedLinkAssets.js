import { sql } from 'kysely';
export async function up(db) {
    await sql `
    DELETE FROM "shared_link_asset"
    USING "shared_link"
    WHERE "shared_link_asset"."sharedLinkId" = "shared_link"."id" AND "shared_link"."type" = 'ALBUM';
  `.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1773956345315-DuplicateSharedLinkAssets.js.map