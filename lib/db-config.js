/**
 * Database configuration: VCAP_SERVICES (BTP) or .env (local).
 * Sets process.env.CDS_DATABASE_URI for CAP PostgreSQL adapter.
 */
function loadDbConfig() {
  const vcap = process.env.VCAP_SERVICES;
  if (vcap) {
    try {
      const services = JSON.parse(vcap);
      // Try common BTP PostgreSQL binding keys
      const pg = services['postgresql-db']?.[0] || services['postgresql']?.[0] || services['postgres']?.[0];
      if (pg?.credentials) {
        const c = pg.credentials;
        const host = c.hostname || c.host;
        const port = c.port || 5432;
        const db = c.database || c.dbname;
        const user = c.username || c.user;
        const password = c.password;
        if (host && user && password) {
          const uri = `postgresql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/${db || 'prapp'}`;
          process.env.CDS_DATABASE_URI = uri;
          return;
        }
      }
    } catch (e) {
      console.warn('db-config: Failed to parse VCAP_SERVICES', e.message);
    }
  }
  // Local: use .env (DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD)
  const host = process.env.DB_HOST || 'localhost';
  const port = process.env.DB_PORT || '5432';
  const db = process.env.DB_NAME || 'prapp';
  const user = process.env.DB_USER || 'postgres';
  const password = process.env.DB_PASSWORD || 'postgres';
  process.env.CDS_DATABASE_URI = `postgresql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/${db}`;
}

module.exports = { loadDbConfig };
