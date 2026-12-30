import 'dotenv/config';
import pg from 'pg';

export const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 3000
});
pool.on('error', err => console.error('Database error:', err.message));
