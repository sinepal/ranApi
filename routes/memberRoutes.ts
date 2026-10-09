
import { Router } from "express";

import {
  getMembers,
  getMember,
  createMember,
  updateMember,
  deleteMember,
} from "../controllers/memberController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.get("/", getMembers);
router.get("/:id", getMember);

// Protected admin routes
router.post("/", protect, createMember);
router.put("/:id", protect, updateMember);
router.delete("/:id", protect, deleteMember);

export default router;
