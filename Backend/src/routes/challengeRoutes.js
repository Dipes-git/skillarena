import { Router } from "express";
import {
  addChallenge,
  deleteChallengeBrief,
  downloadChallengeBrief,
  editChallenge,
  getChallengeById,
  getChallenges,
  getDashboard,
  removeChallenge,
  uploadChallengeBrief,
} from "../controllers/challengeController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { uploadPdf } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.get("/dashboard", protect, getDashboard);
router.get("/challenges", protect, getChallenges);
router.get("/challenges/:id", protect, getChallengeById);
router.post("/challenges", protect, requireRole("admin"), addChallenge);
router.put("/challenges/:id", protect, requireRole("admin"), editChallenge);
router.delete("/challenges/:id", protect, requireRole("admin"), removeChallenge);

router.put(
  "/challenges/:id/brief",
  protect,
  requireRole("admin"),
  uploadPdf,
  checkFileSignature,
  uploadChallengeBrief,
);
router.delete("/challenges/:id/brief", protect, requireRole("admin"), deleteChallengeBrief);
router.get("/challenges/:id/brief", protect, downloadChallengeBrief);

export default router;
