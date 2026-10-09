
import { Router } from "express";

import {
  getDownloads,
  getDownload,
  createDownload,
  updateDownload,
  deleteDownload,
} from "../controllers/downloadController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.get("/", getDownloads);
router.get("/:id", getDownload);

// Protected routes
router.post("/", protect, createDownload);
router.put("/:id", protect, updateDownload);
router.delete("/:id", protect, deleteDownload);

export default router;
