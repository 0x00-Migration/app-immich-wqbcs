import { sql } from 'kysely';
export async function up(db) {
    await sql `CREATE INDEX "stack_updateId_idx" ON "stack" ("updateId");`.execute(db);
    await sql `CREATE INDEX "asset_face_updateId_idx" ON "asset_face" ("updateId");`.execute(db);
    await sql `CREATE INDEX "workflow_updateId_idx" ON "workflow" ("updateId");`.execute(db);
}
export async function down(db) {
    await sql `DROP INDEX "stack_updateId_idx";`.execute(db);
    await sql `DROP INDEX "workflow_updateId_idx";`.execute(db);
    await sql `DROP INDEX "asset_face_updateId_idx";`.execute(db);
}
//# sourceMappingURL=1792517020180-AddUpdateIdIndexes.js.map