import pool from "./db.js";
import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { seedDatabase } from "../data/seedData.js";

export async function createDomainTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name VARCHAR(80) UNIQUE NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      color VARCHAR(20) NOT NULL DEFAULT '#1d4ed8',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS challenges (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
      description TEXT NOT NULL,
      rules TEXT NOT NULL DEFAULT '',
      difficulty VARCHAR(20) NOT NULL DEFAULT 'Intermediate'
        CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
      point_value INTEGER NOT NULL DEFAULT 10 CHECK (point_value > 0),
      pdf_url TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'SUBMISSION'
        CHECK (status IN ('SUBMISSION', 'VOTING', 'COMPLETED')),
      deadline_hours INTEGER NOT NULL DEFAULT 24,
      created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS submissions (
      id SERIAL PRIMARY KEY,
      challenge_id INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(200) NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      media_type VARCHAR(20) NOT NULL DEFAULT 'IMAGE'
        CHECK (media_type IN ('IMAGE', 'CODE', 'TEXT')),
      media_url TEXT,
      code_content TEXT,
      votes INTEGER NOT NULL DEFAULT 0,
      rank INTEGER,
      points_earned INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (challenge_id, user_id)
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS votes (
      id SERIAL PRIMARY KEY,
      challenge_id INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      submission_id INTEGER NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
      vote_value SMALLINT NOT NULL DEFAULT 1 CHECK (vote_value IN (-1, 1)),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, submission_id)
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS comments (
      id SERIAL PRIMARY KEY,
      submission_id INTEGER NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS reports (
      id SERIAL PRIMARY KEY,
      target_type VARCHAR(20) NOT NULL DEFAULT 'SUBMISSION'
        CHECK (target_type IN ('SUBMISSION', 'COMMENT')),
      submission_id INTEGER REFERENCES submissions(id) ON DELETE CASCADE,
      comment_id INTEGER REFERENCES comments(id) ON DELETE CASCADE,
      reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      reason VARCHAR(120) NOT NULL,
      details TEXT NOT NULL DEFAULT '',
      status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'REVIEWED', 'DISMISSED', 'ACTIONED')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS titles (
      id SERIAL PRIMARY KEY,
      category_id INTEGER UNIQUE NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
      champion_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      defense_count INTEGER NOT NULL DEFAULT 1,
      awarded_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS moderation_actions (
      id SERIAL PRIMARY KEY,
      report_id INTEGER NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
      admin_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      action VARCHAR(50) NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createDomainTables();
  await seedDatabase();
}
