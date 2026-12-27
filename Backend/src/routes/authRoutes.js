import { Router } from "express";
import {
  getCurrentUser,
  login,
  logout,
  register,
} from "../controllers/authController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.post("/register", uploadAvatar, checkFileSignature, register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, getCurrentUser);
router.get("/admin-check", protect, requireRole("admin"), (req, res) => {
  res.json({
    status: "ok",
    message: "Admin access verified",
    user: req.currentUser,
  });
});

export default router;
