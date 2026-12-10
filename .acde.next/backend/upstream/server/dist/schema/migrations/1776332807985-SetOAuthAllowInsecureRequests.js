import { sql } from 'kysely';
export async function up(db) {
    await sql `
    UPDATE system_metadata
    SET value = jsonb_set(
      value,
      '{oauth,allowInsecureRequests}',
      'true'::jsonb
    )
    WHERE key = 'system-config'
    AND value->'oauth'->>'issuerUrl' LIKE 'http://%'
  `.execute(db);
}
export async function down(db) {
    await sql `
    UPDATE system_metadata
    SET value = value #- '{oauth,allowInsecureRequests}'
    WHERE key = 'system-config'
  `.execute(db);
}
//# sourceMappingURL=1776332807985-SetOAuthAllowInsecureRequests.js.map