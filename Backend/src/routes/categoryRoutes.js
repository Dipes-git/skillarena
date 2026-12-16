import { Router } from "express";
import {
  addCategory,
  editCategory,
  getCategories,
  getCategoryById,
  removeCategory,
} from "../controllers/categoryController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getCategories);
router.get("/:id", protect, getCategoryById);
router.post("/", protect, requireRole("admin"), addCategory);
router.put("/:id", protect, requireRole("admin"), editCategory);
router.delete("/:id", protect, requireRole("admin"), removeCategory);

export default router;
