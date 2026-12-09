import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "sessions" ADD "isPendingSyncReset" boolean NOT NULL DEFAULT false;`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "sessions" DROP COLUMN "isPendingSyncReset";`.execute(db);
}
//# sourceMappingURL=1752169992364-AddIsPendingSyncReset.js.map