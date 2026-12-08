const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[A-Za-z0-9_.-]{3,50}$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email or username is required";
  } else if (email.includes("@") && !EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}

export function validateRegister({
  name,
  username,
  email,
  password,
  confirmPassword,
  termsAccepted,
}) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Full name must be at least 2 characters";
  }
  if (!username.trim()) {
    errors.username = "Username is required";
  } else if (!USERNAME_REGEX.test(username.trim())) {
    errors.username = "Use 3-50 characters (letters, numbers, _, ., -)";
  }
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  if (!termsAccepted) {
    errors.termsAccepted = "You must accept the Terms and Conditions";
  }
  return errors;
}
