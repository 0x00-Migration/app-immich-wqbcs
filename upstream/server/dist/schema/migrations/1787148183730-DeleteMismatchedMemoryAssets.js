import { sql } from 'kysely';
export async function up(db) {
    await sql `
    DELETE FROM memory_asset
    USING memory, asset
    WHERE memory_asset."memoriesId" = memory.id
      AND memory_asset."assetId" = asset.id
      AND memory."ownerId" != asset."ownerId"
  `.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1787148183730-DeleteMismatchedMemoryAssets.js.map