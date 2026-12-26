import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { uploadSubmissionFile } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import {
  addSubmission,
  editSubmission,
  getSubmissionById,
  getSubmissions,
  removeSubmission,
} from "../controllers/submissionController.js";

const router = Router();

router.get("/", protect, getSubmissions);
router.get("/:id", protect, getSubmissionById);
router.post("/", protect, uploadSubmissionFile, checkFileSignature, addSubmission);
router.put("/:id", protect, uploadSubmissionFile, checkFileSignature, editSubmission);
router.delete("/:id", protect, removeSubmission);

export default router;
