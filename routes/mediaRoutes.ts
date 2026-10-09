import { Router } from "express";

import {
  getMedia,
  getMediaItem,
  createMedia,
  deleteMedia,
} from "../controllers/mediaController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.get("/", getMedia);
router.get("/:id", getMediaItem);

// Protected admin routes
router.post("/", protect, createMedia);
router.delete("/:id", protect, deleteMedia);

export default router;