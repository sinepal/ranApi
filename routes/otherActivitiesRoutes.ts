
import { Router } from "express";

import {
  getOtherActivities,
  getOtherActivity,
  createOtherActivity,
  updateOtherActivity,
  deleteOtherActivity,
} from "../controllers/otherActivitiesController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getOtherActivities);
router.get("/:id", getOtherActivity);

router.post("/", protect, createOtherActivity);
router.put("/:id", protect, updateOtherActivity);
router.delete("/:id", protect, deleteOtherActivity);

export default router;
