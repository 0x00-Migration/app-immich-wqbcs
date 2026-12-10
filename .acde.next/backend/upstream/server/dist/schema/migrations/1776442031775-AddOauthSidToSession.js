import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "session" ADD "oauthSid" character varying;`.execute(db);
    await sql `CREATE INDEX "session_oauthSid_idx" ON "session" ("oauthSid");`.execute(db);
}
export async function down(db) {
    await sql `DROP INDEX "session_oauthSid_idx";`.execute(db);
    await sql `ALTER TABLE "session" DROP COLUMN "oauthSid";`.execute(db);
}
//# sourceMappingURL=1776442031775-AddOauthSidToSession.js.map