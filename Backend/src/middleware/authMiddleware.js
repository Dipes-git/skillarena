import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

export function protect(req, res, next) {
  const authHeader = req.headers.authorization;
  const bearerToken =
    typeof authHeader === "string" && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;
  const token = req.cookies?.[COOKIE_NAME] || bearerToken;

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  if (!decoded || typeof decoded !== "object" || !Number.isInteger(decoded.id)) {
    throw new AppError("Invalid or expired token", 401);
  }

  req.userId = decoded.id;
  req.userRole = decoded.role || "user";
  next();
}

export function requireRole(...allowedRoles) {
  return async (req, res, next) => {
    if (!req.userId) {
      throw new AppError("Not logged in", 401);
    }

    const user = await findById(req.userId);
    if (!user) {
      throw new AppError("Authentication required", 401);
    }
    if (user.status === "suspended") {
      throw new AppError("Account is suspended", 403);
    }
    if (!allowedRoles.includes(user.role)) {
      throw new AppError("You do not have permission to perform this action", 403);
    }

    req.currentUser = user;
    next();
  };
}
