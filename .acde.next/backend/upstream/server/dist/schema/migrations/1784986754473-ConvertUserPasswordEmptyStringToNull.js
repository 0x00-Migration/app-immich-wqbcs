import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "user" ALTER COLUMN "password" DROP NOT NULL;`.execute(db);
    await sql `ALTER TABLE "user" ALTER COLUMN "password" SET DEFAULT NULL;`.execute(db);
    await sql `UPDATE "user" SET "password" = NULL WHERE "password" = '';`.execute(db);
}
export async function down(db) {
    await sql `UPDATE "user" SET "password" = '' WHERE "password" IS NULL;`.execute(db);
    await sql `ALTER TABLE "user" ALTER COLUMN "password" SET DEFAULT '';`.execute(db);
    await sql `ALTER TABLE "user" ALTER COLUMN "password" SET NOT NULL;`.execute(db);
}
//# sourceMappingURL=1784986754473-ConvertUserPasswordEmptyStringToNull.js.map