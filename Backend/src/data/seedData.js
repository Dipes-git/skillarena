import bcrypt from "bcryptjs";
import pool from "../config/db.js";

export async function seedDatabase() {
  const { rows } = await pool.query("SELECT COUNT(*)::int AS count FROM users");
  if (rows[0].count > 0) {
    return;
  }

  const demoPasswordHash = await bcrypt.hash("Password123!", 10);

  const usersResult = await pool.query(
    `INSERT INTO users (name, username, email, password_hash, role, bio, points, streak, wins)
     VALUES
       ('Platform Admin', 'admin', 'admin@skillarena.edu', $1, 'admin', 'Platform Administrator & Course Moderator', 2500, 14, 8),
       ('Alex Rivera', 'alex_craft', 'alex@skillarena.edu', $1, 'user', 'Product designer specializing in accessible UI systems.', 1240, 7, 3),
       ('Maya Chen', 'maya_ux', 'maya@skillarena.edu', $1, 'user', 'Design technologist exploring high-density dashboards.', 980, 5, 2),
       ('Rohit Sharma', 'dev_rohit', 'rohit@skillarena.edu', $1, 'user', 'Frontend engineer and web standards enthusiast.', 840, 4, 1),
       ('Clara Kim', 'clara_k', 'clara@skillarena.edu', $1, 'user', 'Editorial writer and technical documentation lead.', 720, 3, 1)
     RETURNING id, username`,
    [demoPasswordHash],
  );

  const userMap = Object.fromEntries(usersResult.rows.map((u) => [u.username, u.id]));

  const catsResult = await pool.query(
    `INSERT INTO categories (name, description, color)
     VALUES
       ('Design', 'UI systems, interaction design, visual hierarchy, iconography', '#ec4899'),
       ('Code', 'Frontend components, CSS algorithms, accessible widgets', '#10b981'),
       ('Writing', 'Microcopy, technical explainers, documentation, product specs', '#f97316'),
       ('Photography', 'Composition, architectural studies, texture, contrast', '#8b5cf6')
     RETURNING id, name`,
  );

  const catMap = Object.fromEntries(catsResult.rows.map((c) => [c.name, c.id]));

  await pool.query(
    `INSERT INTO titles (category_id, champion_id, defense_count)
     VALUES
       ($1, $2, 3),
       ($3, $4, 2),
       ($5, $6, 1)`,
    [
      catMap.Design,
      userMap.alex_craft,
      catMap.Code,
      userMap.dev_rohit,
      catMap.Writing,
      userMap.clara_k,
    ],
  );

  const challengesResult = await pool.query(
    `INSERT INTO challenges (title, category_id, description, rules, difficulty, point_value, status, deadline_hours, created_by)
     VALUES
       ('Design a Public Transit Departures Screen', $1,
        'Create a clear, high-contrast departure screen for a high-volume urban metro terminal. The display must communicate line routes, track numbers, and delay alerts at a distance.',
        '1920x1080 resolution; must pass WCAG AA contrast standards; zero external commercial brand marks; submit single PNG/JPG screen.',
        'Intermediate', 15, 'VOTING', 6, $4),
       ('Build an Accessible Range Slider Component', $2,
        'Implement a dual-thumb range slider without external libraries. Must support full keyboard navigation (arrows, home, end, page-up) and dynamic ARIA attributes.',
        'Pure HTML/CSS/JS only; no React/Vue dependencies; keyboard accessible; submit code snippet and live demo notes.',
        'Advanced', 20, 'SUBMISSION', 18, $4),
       ('Write Error Guidance for a Database Migration Failure', $3,
        'Draft the system log message and developer-facing guidance notification when an automated schema migration aborts halfway through execution.',
        'Maximum 250 words; include immediate remediation steps, rollback notice, and incident ticket link guidance.',
        'Beginner', 10, 'COMPLETED', 0, $4)
     RETURNING id, title`,
    [catMap.Design, catMap.Code, catMap.Writing, userMap.admin],
  );

  const firstChallengeId = challengesResult.rows[0].id;

  const subsResult = await pool.query(
    `INSERT INTO submissions (challenge_id, user_id, title, description, media_type, votes, rank, points_earned)
     VALUES
       ($1, $2, 'High-Contrast Metro Departure Board', 'Single-view departures layout prioritizing upcoming boarding gates and real-time transit alerts.', 'TEXT', 142, 1, 10),
       ($1, $3, 'Accessible Multi-Line Arrival Grid', 'Grid layout tested for distance readability with high-vis platform badges and audio indicator tags.', 'TEXT', 128, 2, 5),
       ($1, $4, 'Pocket Departure Card Interface', 'Foldable digital card format built for fast single-thumb navigation during commute transit.', 'TEXT', 119, 3, 3)
     RETURNING id`,
    [firstChallengeId, userMap.maya_ux, userMap.dev_rohit, userMap.clara_k],
  );

  const firstSubId = subsResult.rows[0].id;
  const thirdSubId = subsResult.rows[2].id;

  await pool.query(
    `INSERT INTO comments (submission_id, user_id, content)
     VALUES
       ($1, $2, 'The line spacing on the delayed status badge is very readable from distance.'),
       ($1, $3, 'Great use of high-contrast yellow for track assignment numbers.')`,
    [firstSubId, userMap.dev_rohit, userMap.alex_craft],
  );

  await pool.query(
    `INSERT INTO reports (target_type, submission_id, reporter_id, reason, details, status)
     VALUES
       ('SUBMISSION', $1, $2, 'Possible template reuse', 'Looks identical to an existing open-source UI kit without attribution.', 'PENDING')`,
    [thirdSubId, userMap.alex_craft],
  );

  console.log("SkillArena initial database seed completed.");
}
