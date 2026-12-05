import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
import { validateLogin, validateRegister } from "../utils/validator.js";
import {
  clearCookieOptions,
  COOKIE_NAME,
  cookieOptions,
  signToken,
  verifyToken,
} from "../utils/token.js";
import {
  createUser,
  findByEmail,
  findByEmailOrUsername,
  findById,
} from "../models/userModel.js";

function deriveUsername(name, providedUsername) {
  if (typeof providedUsername === "string" && providedUsername.trim()) {
    return providedUsername.trim().toLowerCase();
  }
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_.-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 30);
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `${base || "user"}_${suffix}`;
}

export async function register(req, res) {
  const validationError = validateRegister(req.body);
  if (validationError) {
    throw new AppError(validationError, 400);
  }

  const rawName = req.body.name?.trim() || req.body.username?.trim();
  const username = deriveUsername(rawName, req.body.username);
  const email = req.body.email.trim().toLowerCase();

  const existingByEmail = await findByEmail(email);
  if (existingByEmail) {
    throw new AppError("Email already registered", 409);
  }

  const existingByUsername = await findByEmailOrUsername(username);
  if (existingByUsername) {
    throw new AppError("Username already taken", 409);
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser({
    name: rawName,
    username,
    email,
    passwordHash,
  });

  const token = signToken(user.id, user.role);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  return res.status(201).json({ message: "Registered successfully", user });
}

export async function login(req, res) {
  const validationError = validateLogin(req.body);
  if (validationError) {
    throw new AppError(validationError, 400);
  }

  const identifier = (req.body.email_or_username || req.body.email).trim();
  const user = await findByEmailOrUsername(identifier);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid credentials", 401);
  }

  if (user.status === "suspended") {
    throw new AppError("Account is suspended", 403);
  }

  const token = signToken(user.id, user.role);
  res.cookie(COOKIE_NAME, token, cookieOptions);

  const { password_hash: _removed, ...publicUser } = user;
  return res.json({
    message: "Logged in successfully",
    user: publicUser,
  });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  return res.json({ message: "Logged out successfully" });
}

export async function getCurrentUser(req, res) {
  const token = req.cookies[COOKIE_NAME];
  let payload;
  try {
    payload = verifyToken(token);
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw new AppError("Authentication required", 401);
    }
    throw error;
  }

  if (!payload || typeof payload !== "object" || !Number.isInteger(payload.id)) {
    throw new AppError("Authentication required", 401);
  }

  const user = await findById(payload.id);
  if (!user) {
    throw new AppError("Authentication required", 401);
  }

  return res.json({ user });
}
