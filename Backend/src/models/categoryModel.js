import pool from "../config/db.js";

export async function listCategories() {
  const result = await pool.query(
    `SELECT c.id, c.name, c.description, c.color, c.created_at,
            t.champion_id, u.username AS champion_username, t.defense_count,
            COUNT(ch.id)::int AS challenge_count
     FROM categories c
     LEFT JOIN titles t ON t.category_id = c.id
     LEFT JOIN users u ON u.id = t.champion_id
     LEFT JOIN challenges ch ON ch.category_id = c.id
     GROUP BY c.id, t.champion_id, u.username, t.defense_count
     ORDER BY c.id ASC`,
  );
  return result.rows;
}

export async function findCategoryById(id) {
  const result = await pool.query(
    `SELECT id, name, description, color, created_at
     FROM categories
     WHERE id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createCategory({ name, description = "", color = "#1d4ed8" }) {
  const result = await pool.query(
    `INSERT INTO categories (name, description, color)
     VALUES ($1, $2, $3)
     RETURNING id, name, description, color, created_at`,
    [name, description, color],
  );
  return result.rows[0];
}

export async function updateCategory(id, { name, description = "", color = "#1d4ed8" }) {
  const result = await pool.query(
    `UPDATE categories
     SET name = $1, description = $2, color = $3
     WHERE id = $4
     RETURNING id, name, description, color, created_at`,
    [name, description, color, id],
  );
  return result.rows[0] ?? null;
}

export async function deleteCategory(id) {
  const result = await pool.query(
    `DELETE FROM categories
     WHERE id = $1
     RETURNING id, name`,
    [id],
  );
  return result.rows[0] ?? null;
}
