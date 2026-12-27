import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import {
  deleteAvatar,
  getProfile,
  updateAvatar,
  updateProfileDetails,
} from "../controllers/profileController.js";

const router = Router();

router.get("/", protect, getProfile);
router.put("/", protect, updateProfileDetails);
router.put("/avatar", protect, uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", protect, deleteAvatar);

export default router;
