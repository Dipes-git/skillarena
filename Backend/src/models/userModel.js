import pool from "../config/db.js";

const PUBLIC_COLUMNS =
  "id, name, username, email, role, status, avatar_url, bio, points, streak, wins, created_at";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      username VARCHAR(50) UNIQUE NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'user'
        CHECK (role IN ('admin', 'user')),
      status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'suspended')),
      avatar_url TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      points INTEGER NOT NULL DEFAULT 0,
      streak INTEGER NOT NULL DEFAULT 0,
      wins INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findByEmail(email) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS}, password_hash FROM users WHERE email = $1`,
    [email],
  );
  return result.rows[0] ?? null;
}

export async function findByEmailOrUsername(identifier) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS}, password_hash
     FROM users
     WHERE LOWER(email) = LOWER($1) OR LOWER(username) = LOWER($1)`,
    [identifier],
  );
  return result.rows[0] ?? null;
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createUser({ name, username, email, passwordHash }) {
  const result = await pool.query(
    `INSERT INTO users (name, username, email, password_hash, bio, points, streak)
     VALUES ($1, $2, $3, $4, $5, 10, 1)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, username, email, passwordHash, "SkillArena participant"],
  );
  return result.rows[0];
}
