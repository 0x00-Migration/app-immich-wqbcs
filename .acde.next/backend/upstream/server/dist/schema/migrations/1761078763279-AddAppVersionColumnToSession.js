import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "session" ADD "appVersion" character varying;`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "session" DROP COLUMN "appVersion";`.execute(db);
}
//# sourceMappingURL=1761078763279-AddAppVersionColumnToSession.js.map