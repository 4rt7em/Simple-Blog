import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'SimpleBlog',
  password: process.env.DB_PASSWORD || 'sqlDBpass',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
});

export async function checkDbConnection() {
  try {
    // "SELECT 1" does not read any tables, it just checks if the DB responds
    await pool.query('SELECT 1');

    console.log('Database connection OK');
  } catch (err) {
    // If the query fails, the database connection is broken
    console.error('Database connection FAILED');
    console.error(err.message);
    // Stop the application because the app cannot work without the database
    process.exit(1);
  }
}


export default pool;
