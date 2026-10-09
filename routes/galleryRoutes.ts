
import { Router } from "express";

import {
  getGalleries,
  getGallery,
  createGallery,
  updateGallery,
  addGalleryImages,
  deleteGalleryImage,
  deleteGallery,
} from "../controllers/galleryController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

// =====================================================
// PUBLIC ROUTES
// =====================================================

router.get("/", getGalleries);

router.get("/:id", getGallery);

// =====================================================
// PROTECTED ADMIN ROUTES
// =====================================================

router.post("/", protect, createGallery);

router.put("/:id", protect, updateGallery);

router.post("/:id/images", protect, addGalleryImages);

router.delete(
  "/:id/images/:publicId",
  protect,
  deleteGalleryImage
);

router.delete("/:id", protect, deleteGallery);

export default router;
