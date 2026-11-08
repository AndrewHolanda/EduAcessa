import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getPool, pool } from './index';

// SQL files run in this order. schema.sql comes first because
// the other tables depend on the users table
const files = ['schema.sql', 'schema_extra.sql'];

// Creates the database tables (safe to run more than once)
async function main() {
  for (const file of files) {
    const sql = readFileSync(join(__dirname, file), 'utf8');
    await getPool().query(sql);
    console.log(`${file} applied`);
  }
  console.log('Database tables are ready.');
  await pool?.end();
}

main().catch((err) => {
  console.error('Failed to set up the database:', err.message);
  process.exit(1);
});