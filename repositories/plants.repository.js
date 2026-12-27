import { pool } from '../config/db.js';

const BASE_SELECT = `
  SELECT
    p.id,
    p.name,
    p.watering_days,
    p.light_level,
    p.category_id,
    c.name AS category_name,
    p.created_at
  FROM plants p
  JOIN care_categories c ON c.id = p.category_id
`;

export async function findAllPlants({ search, categoryId } = {}) {
  const conditions = [];
  const params = [];

  if (search) {
    params.push(`%${search}%`);
    conditions.push(`p.name ILIKE $${params.length}`);
  }

  if (categoryId !== undefined) {
    params.push(categoryId);
    conditions.push(`p.category_id = $${params.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { rows } = await pool.query(
    `${BASE_SELECT} ${whereClause} ORDER BY p.id ASC`,
    params
  );
  return rows;
}

export async function findPlantById(id) {
  const { rows } = await pool.query(`${BASE_SELECT} WHERE p.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createPlant({ name, watering_days, light_level = 'medium', category_id }) {
  const { rows } = await pool.query(
    `INSERT INTO plants (name, watering_days, light_level, category_id)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, watering_days, light_level, category_id, created_at`,
    [name, watering_days, light_level, category_id]
  );
  return findPlantById(rows[0].id);
}

export async function updatePlant(id, fields) {
  const allowed = ['name', 'watering_days', 'light_level', 'category_id'];
  const entries = Object.entries(fields).filter(
    ([key, val]) => allowed.includes(key) && val !== undefined
  );

  if (entries.length === 0) {
    return findPlantById(id);
  }

  const setClause = entries.map(([key], idx) => `${key} = $${idx + 1}`).join(', ');
  const values = entries.map(([, val]) => val);
  values.push(id);

  const { rows } = await pool.query(
    `UPDATE plants SET ${setClause} WHERE id = $${values.length} RETURNING id`,
    values
  );

  if (!rows[0]) return null;
  return findPlantById(rows[0].id);
}

export async function deletePlant(id) {
  const { rowCount } = await pool.query('DELETE FROM plants WHERE id = $1', [id]);
  return rowCount > 0;
}
