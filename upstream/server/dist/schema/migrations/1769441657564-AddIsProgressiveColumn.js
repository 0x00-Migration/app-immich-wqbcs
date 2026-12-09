import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "asset_file" ADD "isProgressive" boolean NOT NULL DEFAULT false;`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "asset_file" DROP COLUMN "isProgressive";`.execute(db);
}
//# sourceMappingURL=1769441657564-AddIsProgressiveColumn.js.map