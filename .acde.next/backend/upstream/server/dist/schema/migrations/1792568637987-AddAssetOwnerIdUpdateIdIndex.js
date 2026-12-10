import { sql } from 'kysely';
export async function up(db) {
    await sql `CREATE INDEX "asset_ownerId_updateId_idx" ON "asset" ("ownerId", "updateId");`.execute(db);
}
export async function down(db) {
    await sql `DROP INDEX "asset_ownerId_updateId_idx";`.execute(db);
}
//# sourceMappingURL=1792568637987-AddAssetOwnerIdUpdateIdIndex.js.map