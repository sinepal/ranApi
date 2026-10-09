import { Router } from "express";

import {
  getHeroes,
  getHero,
  createHero,
  updateHero,
  deleteHero,
} from "../controllers/heroController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getHeroes);

router.get("/:id", getHero);

router.post("/", protect, createHero);

router.put("/:id", protect, updateHero);

router.delete("/:id", protect, deleteHero);

export default router;