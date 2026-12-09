import { sql } from 'kysely';
export async function up(db) {
    await sql `
    DELETE FROM asset_face
    USING person, asset
    WHERE asset_face."personId" = person.id
      AND asset_face."assetId" = asset.id
      AND person."ownerId" != asset."ownerId"
  `.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1780435471692-DeleteMismatchedAssetFaces.js.map