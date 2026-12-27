const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[A-Za-z0-9_.-]{3,50}$/;
const HEX_COLOR_REGEX = /^#[0-9A-Fa-f]{6}$/;
const MAX_BCRYPT_BYTES = 72;
const ALLOWED_DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
const ALLOWED_STATUSES = ["SUBMISSION", "VOTING", "COMPLETED"];

export function validateRegister(body) {
  const { name, username, email, password } = body ?? {};
  const resolvedName = typeof name === "string" && name.trim() ? name : username;

  if (
    typeof resolvedName !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (resolvedName.trim().length < 2 || resolvedName.trim().length > 100) {
    return "Name must be between 2 and 100 characters";
  }
  if (
    username !== undefined &&
    (typeof username !== "string" || !USERNAME_REGEX.test(username.trim()))
  ) {
    return "Username must be 3-50 characters (letters, numbers, _, ., -)";
  }
  if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (Buffer.byteLength(password, "utf8") > MAX_BCRYPT_BYTES) {
    return "Password must be at most 72 bytes";
  }

  return null;
}

export function validateLogin(body) {
  const { email, email_or_username, password } = body ?? {};
  const identifier = typeof email_or_username === "string" ? email_or_username : email;

  if (
    typeof identifier !== "string" ||
    typeof password !== "string" ||
    !identifier.trim() ||
    !password
  ) {
    return "Email or username and password are required";
  }
  if (identifier.trim().length > 255) {
    return "Identifier is too long";
  }
  if (identifier.includes("@") && !EMAIL_REGEX.test(identifier.trim())) {
    return "Email is not valid";
  }
  if (Buffer.byteLength(password, "utf8") > MAX_BCRYPT_BYTES) {
    return "Password must be at most 72 bytes";
  }

  return null;
}

export function validateCategory(body) {
  const { name, description, color } = body ?? {};

  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 80) {
    return "Category name must be between 2 and 80 characters";
  }
  if (description !== undefined && (typeof description !== "string" || description.trim().length > 500)) {
    return "Description must be at most 500 characters";
  }
  if (color !== undefined && (typeof color !== "string" || !HEX_COLOR_REGEX.test(color.trim()))) {
    return "Color must be a valid 6-digit hex code (e.g. #1d4ed8)";
  }

  return null;
}

export function validateChallenge(body) {
  const { title, description, rules, category_id, difficulty, point_value, status, deadline_hours } =
    body ?? {};

  if (typeof title !== "string" || title.trim().length < 3 || title.trim().length > 200) {
    return "Challenge title must be between 3 and 200 characters";
  }
  if (typeof description !== "string" || description.trim().length < 10) {
    return "Description must be at least 10 characters";
  }
  if (rules !== undefined && typeof rules !== "string") {
    return "Rules must be a string";
  }
  if (category_id !== undefined && category_id !== null && category_id !== "") {
    const parsedCat = Number(category_id);
    if (!Number.isInteger(parsedCat) || parsedCat <= 0) {
      return "Category ID must be a positive integer";
    }
  }
  if (difficulty !== undefined && !ALLOWED_DIFFICULTIES.includes(difficulty)) {
    return `Difficulty must be one of: ${ALLOWED_DIFFICULTIES.join(", ")}`;
  }
  if (point_value !== undefined) {
    const pts = Number(point_value);
    if (!Number.isInteger(pts) || pts < 1 || pts > 1000) {
      return "Point value must be an integer between 1 and 1000";
    }
  }
  if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
    return `Status must be one of: ${ALLOWED_STATUSES.join(", ")}`;
  }
  if (deadline_hours !== undefined) {
    const hrs = Number(deadline_hours);
    if (!Number.isInteger(hrs) || hrs < 0 || hrs > 720) {
      return "Deadline hours must be an integer between 0 and 720";
    }
  }

  return null;
}

const ALLOWED_MEDIA_TYPES = ["IMAGE", "CODE", "TEXT"];

export function validateSubmission(body, { requireChallengeId = true } = {}) {
  const { challenge_id, title, description, media_type, code_content } = body ?? {};

  if (requireChallengeId) {
    const parsedChallenge = Number(challenge_id);
    if (!Number.isInteger(parsedChallenge) || parsedChallenge <= 0) {
      return "A valid challenge must be selected";
    }
  }
  if (typeof title !== "string" || title.trim().length < 3 || title.trim().length > 200) {
    return "Submission title must be between 3 and 200 characters";
  }
  if (typeof description !== "string" || description.trim().length < 10) {
    return "Description must be at least 10 characters";
  }
  if (media_type !== undefined && !ALLOWED_MEDIA_TYPES.includes(media_type)) {
    return `Media type must be one of: ${ALLOWED_MEDIA_TYPES.join(", ")}`;
  }
  if (code_content !== undefined && typeof code_content !== "string") {
    return "Code content must be a string";
  }

  return null;
}
