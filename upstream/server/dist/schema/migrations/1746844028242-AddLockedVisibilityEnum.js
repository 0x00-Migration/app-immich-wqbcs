import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TYPE "asset_visibility_enum" ADD VALUE IF NOT EXISTS 'locked';`.execute(db);
}
export async function down() {
}
//# sourceMappingURL=1746844028242-AddLockedVisibilityEnum.js.map