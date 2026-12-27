import pool from "../config/db.js";

const BASE_SELECT = `
  SELECT s.id, s.challenge_id, s.user_id, s.title, s.description,
         s.media_type, s.media_url, s.code_content, s.votes, s.rank,
         s.points_earned, s.created_at, s.updated_at,
         ch.title AS challenge_title, ch.status AS challenge_status,
         cat.name AS category_name, cat.color AS category_color,
         u.name AS author_name, u.username AS author_username, u.avatar_url AS author_avatar_url
  FROM submissions s
  JOIN challenges ch ON ch.id = s.challenge_id
  LEFT JOIN categories cat ON cat.id = ch.category_id
  JOIN users u ON u.id = s.user_id
`;

export async function listSubmissions({ userId = null, challengeId = null } = {}) {
  const conditions = [];
  const params = [];

  if (userId) {
    params.push(userId);
    conditions.push(`s.user_id = $${params.length}`);
  }
  if (challengeId) {
    params.push(challengeId);
    conditions.push(`s.challenge_id = $${params.length}`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `${BASE_SELECT} ${whereClause} ORDER BY s.updated_at DESC, s.id DESC`,
    params,
  );
  return result.rows;
}

export async function findSubmissionById(id) {
  const result = await pool.query(`${BASE_SELECT} WHERE s.id = $1`, [id]);
  return result.rows[0] ?? null;
}

export async function createSubmission({
  challenge_id,
  user_id,
  title,
  description,
  media_type = "CODE",
  media_url = null,
  code_content = "",
}) {
  const result = await pool.query(
    `INSERT INTO submissions
       (challenge_id, user_id, title, description, media_type, media_url, code_content)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
    [challenge_id, user_id, title, description, media_type, media_url, code_content],
  );
  return findSubmissionById(result.rows[0].id);
}

export async function updateSubmission(
  id,
  { title, description, media_type, media_url, code_content },
) {
  const result = await pool.query(
    `UPDATE submissions
     SET title = $1,
         description = $2,
         media_type = $3,
         media_url = $4,
         code_content = $5,
         updated_at = NOW()
     WHERE id = $6
     RETURNING id`,
    [title, description, media_type, media_url, code_content, id],
  );
  if (result.rowCount === 0) return null;
  return findSubmissionById(id);
}

export async function deleteSubmission(id) {
  const result = await pool.query(
    `DELETE FROM submissions
     WHERE id = $1
     RETURNING id, title, media_url`,
    [id],
  );
  return result.rows[0] ?? null;
}
