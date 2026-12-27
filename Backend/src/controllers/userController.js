import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import {
  deleteUserById,
  findAllUsers,
  findById,
  updateUserAdminFields,
} from "../models/userModel.js";

const ALLOWED_ROLES = ["admin", "user"];
const ALLOWED_STATUSES = ["active", "suspended"];

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid user ID", 400);
  }
  return id;
}

export async function getUsers(req, res) {
  const users = await findAllUsers();
  return res.json(users);
}

export async function editUser(req, res) {
  const id = parseId(req.params.id);
  const existing = await findById(id);
  if (!existing) {
    throw new AppError("User not found", 404);
  }

  const role = req.body?.role ?? existing.role;
  const status = req.body?.status ?? existing.status;

  if (!ALLOWED_ROLES.includes(role)) {
    throw new AppError(`Role must be one of: ${ALLOWED_ROLES.join(", ")}`, 400);
  }
  if (!ALLOWED_STATUSES.includes(status)) {
    throw new AppError(`Status must be one of: ${ALLOWED_STATUSES.join(", ")}`, 400);
  }
  if (id === req.userId && (role !== "admin" || status !== "active")) {
    throw new AppError("You cannot demote or suspend your own admin account", 400);
  }

  const user = await updateUserAdminFields(id, { role, status });
  return res.json({ message: "User updated", user });
}

export async function removeUser(req, res) {
  const id = parseId(req.params.id);
  if (id === req.userId) {
    throw new AppError("You cannot delete your own account", 400);
  }

  const deleted = await deleteUserById(id);
  if (!deleted) {
    throw new AppError("User not found", 404);
  }

  await removeUpload(deleted.avatar_url);
  return res.json({ message: "User deleted", user: deleted });
}
