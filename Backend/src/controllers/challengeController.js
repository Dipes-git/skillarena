import { AppError } from "../utils/AppError.js";
import { validateChallenge } from "../utils/validator.js";
import { removeUpload, uploadPath } from "../utils/files.js";
import { listCategories } from "../models/categoryModel.js";
import {
  createChallenge,
  deleteChallenge,
  findChallengeById,
  getDashboardStats,
  listChallenges,
  listLeaderboard,
  setChallengePdf,
  updateChallenge,
} from "../models/challengeModel.js";

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid challenge ID", 400);
  }
  return id;
}

export async function getChallenges(req, res) {
  const challenges = await listChallenges();
  res.json(challenges);
}

export async function getChallengeById(req, res) {
  const id = parseId(req.params.id);
  const challenge = await findChallengeById(id);
  if (!challenge) {
    throw new AppError("Challenge not found", 404);
  }
  res.json(challenge);
}

export async function addChallenge(req, res) {
  const validationError = validateChallenge(req.body);
  if (validationError) {
    throw new AppError(validationError, 400);
  }

  const challenge = await createChallenge({
    title: req.body.title.trim(),
    category_id: req.body.category_id ? Number(req.body.category_id) : null,
    description: req.body.description.trim(),
    rules: (req.body.rules || "").trim(),
    difficulty: req.body.difficulty || "Intermediate",
    point_value: req.body.point_value !== undefined ? Number(req.body.point_value) : 10,
    status: req.body.status || "SUBMISSION",
    deadline_hours: req.body.deadline_hours !== undefined ? Number(req.body.deadline_hours) : 24,
    created_by: req.userId,
  });

  res.status(201).json({ message: "Challenge created", challenge });
}

export async function editChallenge(req, res) {
  const id = parseId(req.params.id);
  const validationError = validateChallenge(req.body);
  if (validationError) {
    throw new AppError(validationError, 400);
  }

  const challenge = await updateChallenge(id, {
    title: req.body.title.trim(),
    category_id: req.body.category_id ? Number(req.body.category_id) : null,
    description: req.body.description.trim(),
    rules: (req.body.rules || "").trim(),
    difficulty: req.body.difficulty || "Intermediate",
    point_value: req.body.point_value !== undefined ? Number(req.body.point_value) : 10,
    status: req.body.status || "SUBMISSION",
    deadline_hours: req.body.deadline_hours !== undefined ? Number(req.body.deadline_hours) : 24,
  });
  if (!challenge) {
    throw new AppError("Challenge not found", 404);
  }

  res.json({ message: "Challenge updated", challenge });
}

export async function removeChallenge(req, res) {
  const id = parseId(req.params.id);
  const deleted = await deleteChallenge(id);
  if (!deleted) {
    throw new AppError("Challenge not found", 404);
  }
  await removeUpload(deleted.pdf_url);
  res.json({ message: "Challenge deleted", challenge: deleted });
}

export async function uploadChallengeBrief(req, res) {
  if (!req.file) {
    throw new AppError("Choose a PDF brief to upload", 400);
  }

  const newPath = `briefs/${req.file.filename}`;
  try {
    const id = parseId(req.params.id);
    const existing = await findChallengeById(id);
    if (!existing) {
      throw new AppError("Challenge not found", 404);
    }
    const updated = await setChallengePdf(id, newPath);
    await removeUpload(existing.pdf_url);
    res.json({ message: "Challenge brief uploaded", challenge: updated });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteChallengeBrief(req, res) {
  const id = parseId(req.params.id);
  const existing = await findChallengeById(id);
  if (!existing) {
    throw new AppError("Challenge not found", 404);
  }

  const updated = await setChallengePdf(id, null);
  await removeUpload(existing.pdf_url);
  res.json({ message: "Challenge brief removed", challenge: updated });
}

export async function downloadChallengeBrief(req, res, next) {
  const id = parseId(req.params.id);
  const challenge = await findChallengeById(id);
  if (!challenge) {
    throw new AppError("Challenge not found", 404);
  }
  if (!challenge.pdf_url) {
    throw new AppError("This challenge has no PDF brief attached", 404);
  }

  const cleaned = challenge.pdf_url.replace(/^\/?uploads\//, "");
  res.sendFile(
    uploadPath(cleaned),
    {
      headers: {
        "Content-Disposition": `inline; filename="challenge-${challenge.id}-brief.pdf"`,
      },
    },
    (err) => {
      if (err && !res.headersSent) {
        next(new AppError("Brief file not found on server", 404));
      }
    },
  );
}

export async function getDashboard(req, res) {
  const [challenges, categories, leaderboard, stats] = await Promise.all([
    listChallenges(),
    listCategories(),
    listLeaderboard(5),
    getDashboardStats(req.userId),
  ]);

  res.json({
    challenges,
    categories,
    leaderboard,
    stats,
  });
}
