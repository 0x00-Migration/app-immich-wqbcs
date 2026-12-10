import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "session" ADD "oauthBearerToken" character varying;`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "session" DROP COLUMN "oauthBearerToken";`.execute(db);
}
//# sourceMappingURL=1784647658615-AddOAuthBearerTokenToSession.js.map