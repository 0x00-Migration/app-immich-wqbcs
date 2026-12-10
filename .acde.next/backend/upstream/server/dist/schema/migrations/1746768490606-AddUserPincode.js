import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "users" ADD "pinCode" character varying;`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "users" DROP COLUMN "pinCode";`.execute(db);
}
//# sourceMappingURL=1746768490606-AddUserPincode.js.map