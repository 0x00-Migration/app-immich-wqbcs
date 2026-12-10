import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "asset_file" ADD "isTransparent" boolean NOT NULL DEFAULT false;`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "asset_file" DROP COLUMN "isTransparent";`.execute(db);
}
//# sourceMappingURL=1771639515206-AddIsTransparentColumn.js.map