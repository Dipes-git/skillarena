import { AppError } from "../utils/AppError.js";
import { validateSubmission } from "../utils/validator.js";
import { removeUpload } from "../utils/files.js";
import { findChallengeById } from "../models/challengeModel.js";
import {
  createSubmission,
  deleteSubmission,
  findSubmissionById,
  listSubmissions,
  updateSubmission,
} from "../models/submissionModel.js";

function parseId(rawId, label = "submission") {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(`Invalid ${label} ID`, 400);
  }
  return id;
}

export async function getSubmissions(req, res) {
  const onlyMine = req.query.mine === "true";
  const challengeId = req.query.challenge_id
    ? parseId(req.query.challenge_id, "challenge")
    : null;

  const rows = await listSubmissions({
    userId: onlyMine ? req.userId : null,
    challengeId,
  });
  return res.json(rows);
}

export async function getSubmissionById(req, res) {
  const id = parseId(req.params.id);
  const submission = await findSubmissionById(id);
  if (!submission) {
    throw new AppError("Submission not found", 404);
  }
  return res.json(submission);
}

export async function addSubmission(req, res) {
  const uploadedPath = req.file ? `submissions/${req.file.filename}` : null;

  try {
    const validationError = validateSubmission(req.body, { requireChallengeId: true });
    if (validationError) {
      throw new AppError(validationError, 400);
    }

    const challengeId = Number(req.body.challenge_id);
    const challenge = await findChallengeById(challengeId);
    if (!challenge) {
      throw new AppError("Selected challenge does not exist", 404);
    }

    const mediaType = req.body.media_type || (uploadedPath ? "IMAGE" : "CODE");
    const submission = await createSubmission({
      challenge_id: challengeId,
      user_id: req.userId,
      title: req.body.title.trim(),
      description: req.body.description.trim(),
      media_type: mediaType,
      media_url: uploadedPath,
      code_content: (req.body.code_content || "").trim(),
    });

    return res.status(201).json({ message: "Submission created", submission });
  } catch (error) {
    if (uploadedPath) {
      await removeUpload(uploadedPath);
    }
    if (error.code === "23505") {
      throw new AppError("You have already submitted an entry for this challenge", 409);
    }
    throw error;
  }
}

export async function editSubmission(req, res) {
  const uploadedPath = req.file ? `submissions/${req.file.filename}` : null;

  try {
    const id = parseId(req.params.id);
    const existing = await findSubmissionById(id);
    if (!existing) {
      throw new AppError("Submission not found", 404);
    }

    if (existing.user_id !== req.userId && req.userRole !== "admin") {
      throw new AppError("You can only edit your own submissions", 403);
    }

    const validationError = validateSubmission(req.body, { requireChallengeId: false });
    if (validationError) {
      throw new AppError(validationError, 400);
    }

    const nextMediaUrl = uploadedPath ?? existing.media_url;
    const updated = await updateSubmission(id, {
      title: req.body.title.trim(),
      description: req.body.description.trim(),
      media_type: req.body.media_type || existing.media_type,
      media_url: nextMediaUrl,
      code_content:
        req.body.code_content !== undefined
          ? req.body.code_content.trim()
          : existing.code_content || "",
    });

    if (uploadedPath && existing.media_url && existing.media_url !== uploadedPath) {
      await removeUpload(existing.media_url);
    }

    return res.json({ message: "Submission updated", submission: updated });
  } catch (error) {
    if (uploadedPath) {
      await removeUpload(uploadedPath);
    }
    throw error;
  }
}

export async function removeSubmission(req, res) {
  const id = parseId(req.params.id);
  const existing = await findSubmissionById(id);
  if (!existing) {
    throw new AppError("Submission not found", 404);
  }

  if (existing.user_id !== req.userId && req.userRole !== "admin") {
    throw new AppError("You can only delete your own submissions", 403);
  }

  const deleted = await deleteSubmission(id);
  await removeUpload(deleted?.media_url);
  return res.json({ message: "Submission deleted", submission: deleted });
}
