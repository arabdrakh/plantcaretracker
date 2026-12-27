import { pool } from '../config/db.js';

export async function findAllCategories() {
  const { rows } = await pool.query(
    'SELECT id, name FROM care_categories ORDER BY name ASC'
  );
  return rows;
}
