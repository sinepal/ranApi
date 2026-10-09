import { Router } from "express";

import {
  getNews,
  getSingleNews,
  createNews,
  updateNews,
  deleteNews,
} from "../controllers/newsController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getNews);

router.get("/:id", getSingleNews);

router.post("/", protect, createNews);

router.put("/:id", protect, updateNews);

router.delete("/:id", protect, deleteNews);

export default router;