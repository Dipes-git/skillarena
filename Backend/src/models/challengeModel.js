import pool from "../config/db.js";

export async function listChallenges() {
  const result = await pool.query(
    `SELECT ch.id, ch.title, ch.category_id, cat.name AS category_name, cat.color AS category_color,
            ch.description, ch.rules, ch.difficulty, ch.point_value, ch.pdf_url,
            (ch.pdf_url IS NOT NULL AND ch.pdf_url <> '') AS has_brief,
            ch.status, ch.deadline_hours, ch.created_by, ch.created_at,
            COUNT(s.id)::int AS submission_count
     FROM challenges ch
     LEFT JOIN categories cat ON cat.id = ch.category_id
     LEFT JOIN submissions s ON s.challenge_id = ch.id
     GROUP BY ch.id, cat.name, cat.color
     ORDER BY ch.created_at DESC, ch.id ASC`,
  );
  return result.rows;
}

export async function findChallengeById(id) {
  const result = await pool.query(
    `SELECT ch.id, ch.title, ch.category_id, cat.name AS category_name, cat.color AS category_color,
            ch.description, ch.rules, ch.difficulty, ch.point_value, ch.pdf_url,
            (ch.pdf_url IS NOT NULL AND ch.pdf_url <> '') AS has_brief,
            ch.status, ch.deadline_hours, ch.created_by, ch.created_at,
            COUNT(s.id)::int AS submission_count
     FROM challenges ch
     LEFT JOIN categories cat ON cat.id = ch.category_id
     LEFT JOIN submissions s ON s.challenge_id = ch.id
     WHERE ch.id = $1
     GROUP BY ch.id, cat.name, cat.color`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function createChallenge({
  title,
  category_id = null,
  description,
  rules = "",
  difficulty = "Intermediate",
  point_value = 10,
  status = "SUBMISSION",
  deadline_hours = 24,
  created_by = null,
}) {
  const result = await pool.query(
    `INSERT INTO challenges
       (title, category_id, description, rules, difficulty, point_value, status, deadline_hours, created_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING id`,
    [title, category_id, description, rules, difficulty, point_value, status, deadline_hours, created_by],
  );
  return findChallengeById(result.rows[0].id);
}

export async function updateChallenge(
  id,
  { title, category_id = null, description, rules = "", difficulty = "Intermediate", point_value = 10, status = "SUBMISSION", deadline_hours = 24 },
) {
  const result = await pool.query(
    `UPDATE challenges
     SET title = $1,
         category_id = $2,
         description = $3,
         rules = $4,
         difficulty = $5,
         point_value = $6,
         status = $7,
         deadline_hours = $8
     WHERE id = $9
     RETURNING id`,
    [title, category_id, description, rules, difficulty, point_value, status, deadline_hours, id],
  );
  if (result.rowCount === 0) return null;
  return findChallengeById(id);
}

export async function setChallengePdf(id, pdfUrl) {
  const result = await pool.query(
    `UPDATE challenges
     SET pdf_url = $2
     WHERE id = $1
     RETURNING id`,
    [id, pdfUrl],
  );
  if (result.rowCount === 0) return null;
  return findChallengeById(id);
}

export async function deleteChallenge(id) {
  const result = await pool.query(
    `DELETE FROM challenges
     WHERE id = $1
     RETURNING id, title, pdf_url`,
    [id],
  );
  return result.rows[0] ?? null;
}

export async function listLeaderboard(limit = 5) {
  const result = await pool.query(
    `SELECT id, name, username, role, avatar_url, points, streak, wins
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
