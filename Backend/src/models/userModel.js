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

export async function findAllUsers() {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS},
       (SELECT COUNT(*)::int FROM submissions s WHERE s.user_id = users.id) AS submission_count
     FROM users
     ORDER BY created_at DESC, id DESC`,
  );
  return result.rows;
}

export async function createUser({
  name,
  username,
  email,
  passwordHash,
  avatarUrl = "",
}) {
  const result = await pool.query(
    `INSERT INTO users (name, username, email, password_hash, avatar_url, bio, points, streak)
     VALUES ($1, $2, $3, $4, $5, $6, 10, 1)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, username, email, passwordHash, avatarUrl, "SkillArena participant"],
  );
  return result.rows[0];
}

export async function setAvatarUrl(id, avatarUrl) {
  const result = await pool.query(
    `UPDATE users
     SET avatar_url = $2
     WHERE id = $1
     RETURNING ${PUBLIC_COLUMNS}`,
    [id, avatarUrl ?? ""],
  );
  return result.rows[0] ?? null;
}

export async function updateUserProfile(id, { name, bio }) {
  const result = await pool.query(
    `UPDATE users
     SET name = $2, bio = $3
     WHERE id = $1
     RETURNING ${PUBLIC_COLUMNS}`,
    [id, name, bio],
  );
  return result.rows[0] ?? null;
}

export async function updateUserAdminFields(id, { role, status }) {
  const result = await pool.query(
    `UPDATE users
     SET role = $2, status = $3
     WHERE id = $1
     RETURNING ${PUBLIC_COLUMNS}`,
    [id, role, status],
  );
  return result.rows[0] ?? null;
}

export async function deleteUserById(id) {
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id],
  );
  return result.rows[0] ?? null;
}
