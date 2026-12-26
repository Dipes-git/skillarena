import { AppError } from "../utils/AppError.js";
import { findById, setAvatarUrl, updateUserProfile } from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function getProfile(req, res) {
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("Authentication required", 401);
  }
  return res.json({ user });
}

export async function updateProfileDetails(req, res) {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const bio = typeof req.body?.bio === "string" ? req.body.bio.trim() : "";

  if (name.length < 2 || name.length > 100) {
    throw new AppError("Name must be between 2 and 100 characters", 400);
  }
  if (bio.length > 300) {
    throw new AppError("Bio must be at most 300 characters", 400);
  }

  const user = await updateUserProfile(req.userId, { name, bio });
  if (!user) {
    throw new AppError("User not found", 404);
  }

  return res.json({ message: "Profile updated", user });
}

export async function updateAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Choose a JPG, PNG, or WebP image to upload", 400);
  }

  const newPath = `avatars/${req.file.filename}`;
  const existing = await findById(req.userId);
  if (!existing) {
    await removeUpload(newPath);
    throw new AppError("Authentication required", 401);
  }

  try {
    const user = await setAvatarUrl(req.userId, newPath);
    await removeUpload(existing.avatar_url);
    return res.json({ message: "Profile picture updated", user });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteAvatar(req, res) {
  const existing = await findById(req.userId);
  if (!existing) {
    throw new AppError("Authentication required", 401);
  }

  if (existing.role !== "admin") {
    throw new AppError(
      "Profile picture is mandatory for user accounts. Upload a new picture to replace it instead.",
      400,
    );
  }

  const oldPath = existing.avatar_url;
  const user = await setAvatarUrl(req.userId, "");
  await removeUpload(oldPath);
  return res.json({ message: "Profile picture removed", user });
}
