import { Router } from "express";
import { getCategories, getChallenges } from "../controllers/challengeController.js";

const router = Router();

router.get("/categories", getCategories);
router.get("/challenges", getChallenges);

export default router;
