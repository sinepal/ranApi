
import { Router } from "express";

import {
  getAppreciations,
  getAppreciation,
  createAppreciation,
  updateAppreciation,
  deleteAppreciation,
} from "../controllers/appreciationController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.get("/", getAppreciations);
router.get("/:id", getAppreciation);

// Admin routes
router.post("/", protect, createAppreciation);
router.put("/:id", protect, updateAppreciation);
router.delete("/:id", protect, deleteAppreciation);

export default router;
