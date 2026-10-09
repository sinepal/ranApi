import { Router } from "express";

import {
  getPublications,
  getPublication,
  createPublication,
  updatePublication,
  deletePublication,
} from "../controllers/publicationController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.get("/", getPublications);
router.get("/:id", getPublication);

// Protected admin routes
router.post("/", protect, createPublication);
router.put("/:id", protect, updatePublication);
router.delete("/:id", protect, deletePublication);

export default router;