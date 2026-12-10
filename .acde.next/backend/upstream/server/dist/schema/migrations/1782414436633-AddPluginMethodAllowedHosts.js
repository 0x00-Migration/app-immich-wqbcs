import { sql } from 'kysely';
export async function up(db) {
    await sql `ALTER TABLE "plugin_method" ADD "allowedHosts" character varying[] NOT NULL DEFAULT '{}';`.execute(db);
}
export async function down(db) {
    await sql `ALTER TABLE "plugin_method" DROP COLUMN "allowedHosts";`.execute(db);
}
//# sourceMappingURL=1782414436633-AddPluginMethodAllowedHosts.js.map