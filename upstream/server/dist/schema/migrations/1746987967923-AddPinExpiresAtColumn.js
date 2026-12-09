import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "sessions" ADD "pinExpiresAt" timestamp with time zone;`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "sessions" DROP COLUMN "pinExpiresAt";`.execute(db);
}
//# sourceMappingURL=1746987967923-AddPinExpiresAtColumn.js.map