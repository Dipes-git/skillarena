import { AppError } from "../utils/AppError.js";
import { validateChallenge } from "../utils/validator.js";
import { listCategories } from "../models/categoryModel.js";
import {
  createChallenge,
  deleteChallenge,
  findChallengeById,
  getDashboardStats,
  listChallenges,
  listLeaderboard,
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
  res.json({ message: "Challenge deleted", challenge: deleted });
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
