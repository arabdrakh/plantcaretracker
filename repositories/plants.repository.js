import { pool } from '../config/db.js';

const BASE_SELECT = `
  SELECT
    p.id,
    p.name,
    p.species,
    p.location,
    p.watering_days AS "wateringInterval",
    p.is_healthy AS "isHealthy",
    p.category_id,
    c.name AS "categoryName"
  FROM plants p
  JOIN care_categories c ON c.id = p.category_id
`;

const sortColumns = {
  name: 'p.name',
  species: 'p.species',
  location: 'p.location',
  wateringInterval: 'p.watering_days'
};

export async function findAllPlants({ search, location, categoryId, sort, order } = {}) {
  const conditions = [];
  const params = [];

  if (search) {
    params.push(`%${search}%`);
    conditions.push(`concat_ws(' ', p.name, p.species, p.location) ILIKE $${params.length}`);
  }

  if (location) {
    params.push(`%${location}%`);
    conditions.push(`p.location ILIKE $${params.length}`);
  }

  if (categoryId !== undefined) {
    params.push(categoryId);
    conditions.push(`p.category_id = $${params.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const sortColumn = sortColumns[sort] || sortColumns.name;
  const direction = order === 'desc' ? 'DESC' : 'ASC';
  const { rows } = await pool.query(
    `${BASE_SELECT} ${whereClause} ORDER BY ${sortColumn} ${direction}, p.id ASC`,
    params
  );
  return rows;
}

export async function findPlantById(id) {
  const { rows } = await pool.query(`${BASE_SELECT} WHERE p.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function createPlant({ name, species, location, wateringInterval, isHealthy, category_id }) {
  const { rows } = await pool.query(
    `INSERT INTO plants (name, species, location, watering_days, is_healthy, category_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id`,
    [name, species, location, wateringInterval, isHealthy, category_id]
  );
  return findPlantById(rows[0].id);
}

export async function updatePlant(id, fields) {
  const columns = {
    name: 'name',
    species: 'species',
    location: 'location',
    wateringInterval: 'watering_days',
    isHealthy: 'is_healthy',
    category_id: 'category_id'
  };
  const entries = Object.entries(fields).filter(([key, value]) => columns[key] && value !== undefined);

  if (entries.length === 0) return findPlantById(id);

  const values = entries.map(([, value]) => value);
  const setClause = entries.map(([key], index) => `${columns[key]} = $${index + 1}`).join(', ');
  values.push(id);
  const { rows } = await pool.query(
    `UPDATE plants SET ${setClause} WHERE id = $${values.length} RETURNING id`,
    values
  );
  if (!rows[0]) return null;
  return findPlantById(rows[0].id);
}

export async function getPlantStats() {
  const { rows } = await pool.query(`
    SELECT
      COUNT(*)::integer AS total,
      COUNT(*) FILTER (WHERE is_healthy)::integer AS healthy,
      COUNT(*) FILTER (WHERE NOT is_healthy)::integer AS "needsCare"
    FROM plants
  `);
  return rows[0];
}

export async function deletePlant(id) {
  const { rowCount } = await pool.query('DELETE FROM plants WHERE id = $1', [id]);
  return rowCount > 0;
}
