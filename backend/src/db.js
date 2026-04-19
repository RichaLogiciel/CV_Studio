import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../.env') });

const { Pool } = pg;

/**
 * Supports either:
 * - DATABASE_URL — full URI (recommended), e.g.
 *   postgresql://USER:PASSWORD@localhost:5432/cv_studio
 * - OR separate vars — DB_NAME (database name), DB_USER, DB_PASSWORD, DB_HOST, DB_PORT
 */
function getPoolConfig() {
  if (process.env.DATABASE_URL?.trim()) {
    return { connectionString: process.env.DATABASE_URL.trim() };
  }

  const database = process.env.DB_NAME?.trim() || process.env.PGDATABASE?.trim();
  if (!database) {
    console.error(
      '\n[CV_Studio] Database not configured. Use one of:\n' +
        '  • DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME\n' +
        '  • or set DB_NAME=cv_studio plus DB_USER, DB_PASSWORD (and optional DB_HOST, DB_PORT)\n'
    );
    process.exit(1);
  }

  return {
    host: process.env.DB_HOST?.trim() || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    user: process.env.DB_USER?.trim() || 'postgres',
    password: process.env.DB_PASSWORD ?? '',
    database,
  };
}

export const pool = new Pool(getPoolConfig());
