import { listCategories, listChallenges } from "../models/challengeModel.js";

export async function getCategories(req, res) {
  const categories = await listCategories();
  res.json(categories);
}

export async function getChallenges(req, res) {
  const challenges = await listChallenges();
  res.json(challenges);
}
