import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "sessions" RENAME "expiredAt" TO "expiresAt";`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "sessions" RENAME "expiresAt" TO "expiredAt";`.execute(db);
}
//# sourceMappingURL=1747338664832-SessionRename.js.map