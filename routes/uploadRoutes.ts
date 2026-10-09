import { Router } from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadImage,
  uploadDocument,
} from "../controllers/uploadController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

router.post(
  "/image",
  protect,
  upload.single("file"),
  uploadImage
);

router.post(
  "/document",
  protect,
  upload.single("file"),
  uploadDocument
);

export default router;