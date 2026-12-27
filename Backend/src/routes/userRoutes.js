import { Router } from "express";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { editUser, getUsers, removeUser } from "../controllers/userController.js";

const router = Router();

router.get("/", protect, requireRole("admin"), getUsers);
router.put("/:id", protect, requireRole("admin"), editUser);
router.delete("/:id", protect, requireRole("admin"), removeUser);

export default router;
