import { Router } from "express";
import {
  getCategories,
  getChallenges,
  getDashboard,
} from "../controllers/challengeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/dashboard", protect, getDashboard);
router.get("/categories", protect, getCategories);
router.get("/challenges", protect, getChallenges);

export default router;
