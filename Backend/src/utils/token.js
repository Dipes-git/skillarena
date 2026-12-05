import jwt from "jsonwebtoken";

export const COOKIE_NAME = "token";
const TOKEN_LIFETIME = process.env.JWT_EXPIRES_IN || "1d";
const TOKEN_MAX_AGE = 24 * 60 * 60 * 1000;

const baseCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export const cookieOptions = {
  ...baseCookieOptions,
  maxAge: TOKEN_MAX_AGE,
};

export const clearCookieOptions = baseCookieOptions;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("JWT_SECRET must be set to a value of at least 32 bytes.");
  }
  return secret;
}

export function validateAuthConfiguration() {
  jwt.sign({ id: 0 }, getJwtSecret(), { expiresIn: TOKEN_LIFETIME });
}

export function signToken(userId, role = "user") {
  return jwt.sign({ id: userId, role }, getJwtSecret(), {
    expiresIn: TOKEN_LIFETIME,
  });
}

export function verifyToken(token) {
  return jwt.verify(token, getJwtSecret());
}
