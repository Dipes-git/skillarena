import {
  getDashboardStats,
  listCategories,
  listChallenges,
  listLeaderboard,
} from "../models/challengeModel.js";

export async function getCategories(req, res) {
  const categories = await listCategories();
  res.json(categories);
}

export async function getChallenges(req, res) {
  const challenges = await listChallenges();
  res.json(challenges);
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
