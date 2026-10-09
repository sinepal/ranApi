import { Router } from "express";

import {
  getPrograms,
  getProgram,
  getProgramBySlug,
  createProgram,
  updateProgram,
  deleteProgram,
  addProgram,
  updateEmbeddedProgram,
  deleteEmbeddedProgram,
} from "../controllers/programController.js";

import protect from "../middleware/authMiddleware.js";

import validate from "../middleware/validate.js";

import {
  createProgramSchema,
  updateProgramSchema,
} from "../types/programSchemas.js";

const router = Router();

// ============================================================
// PUBLIC ROUTES
// ============================================================

// Get all program categories
router.get("/", getPrograms);

// Get a program by category slug and program slug
router.get(
  "/:categorySlug/:programSlug",
  getProgramBySlug
);

// Get one program category by ID
router.get("/:id", getProgram);

// ============================================================
// PROTECTED ADMIN ROUTES
// ============================================================

// Create program category
router.post(
  "/",
  protect,
  validate(createProgramSchema),
  createProgram
);

// Update program category
router.put(
  "/:id",
  protect,
  validate(updateProgramSchema),
  updateProgram
);

// Delete program category
router.delete(
  "/:id",
  protect,
  deleteProgram
);

// ============================================================
// EMBEDDED PROGRAM ROUTES
// ============================================================

// Add a program to an existing category
router.post(
  "/:categoryId/programs",
  protect,
  addProgram
);

// Update an embedded program
router.put(
  "/:categoryId/programs/:programId",
  protect,
  updateEmbeddedProgram
);

// Delete an embedded program
router.delete(
  "/:categoryId/programs/:programId",
  protect,
  deleteEmbeddedProgram
);

export default router;