import { Router } from "express";
import {
  addChallenge,
  editChallenge,
  getChallengeById,
  getChallenges,
  getDashboard,
  removeChallenge,
} from "../controllers/challengeController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/dashboard", protect, getDashboard);
router.get("/challenges", protect, getChallenges);
router.get("/challenges/:id", protect, getChallengeById);
router.post("/challenges", protect, requireRole("admin"), addChallenge);
router.put("/challenges/:id", protect, requireRole("admin"), editChallenge);
router.delete("/challenges/:id", protect, requireRole("admin"), removeChallenge);

export default router;
