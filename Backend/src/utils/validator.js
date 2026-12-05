const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[A-Za-z0-9_.-]{3,50}$/;
const MAX_BCRYPT_BYTES = 72;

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
  if (username !== undefined && (typeof username !== "string" || !USERNAME_REGEX.test(username.trim()))) {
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
