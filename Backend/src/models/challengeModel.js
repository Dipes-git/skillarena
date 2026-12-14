import pool from "../config/db.js";

export async function listCategories() {
  const result = await pool.query(
    `SELECT c.id, c.name, c.description, c.color, c.created_at,
            t.champion_id, u.username AS champion_username, t.defense_count
     FROM categories c
     LEFT JOIN titles t ON t.category_id = c.id
     LEFT JOIN users u ON u.id = t.champion_id
     ORDER BY c.id ASC`,
  );
  return result.rows;
}

export async function listChallenges() {
  const result = await pool.query(
    `SELECT ch.id, ch.title, ch.category_id, cat.name AS category_name, cat.color AS category_color,
            ch.description, ch.rules, ch.difficulty, ch.point_value, ch.pdf_url,
            ch.status, ch.deadline_hours, ch.created_at,
            COUNT(s.id)::int AS submission_count
     FROM challenges ch
     LEFT JOIN categories cat ON cat.id = ch.category_id
     LEFT JOIN submissions s ON s.challenge_id = ch.id
     GROUP BY ch.id, cat.name, cat.color
     ORDER BY ch.created_at DESC, ch.id ASC`,
  );
  return result.rows;
}

export async function listLeaderboard(limit = 5) {
  const result = await pool.query(
    `SELECT id, name, username, role, points, streak, wins
     FROM users
     WHERE status = 'active'
     ORDER BY points DESC, wins DESC, id ASC
     LIMIT $1`,
    [limit],
  );
  return result.rows;
}

export async function getDashboardStats(userId) {
  const result = await pool.query(
    `SELECT
       (SELECT COUNT(*)::int FROM challenges) AS total_challenges,
       (SELECT COUNT(*)::int FROM challenges WHERE status IN ('SUBMISSION', 'VOTING')) AS active_challenges,
       (SELECT COUNT(*)::int FROM submissions) AS total_submissions,
       (SELECT COUNT(*)::int FROM submissions WHERE user_id = $1) AS my_submissions`,
    [userId],
  );
  return result.rows[0];
}
