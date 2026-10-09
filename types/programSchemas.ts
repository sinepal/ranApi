import { z } from "zod";

// ============================================================
// CLOUDINARY FILE
// ============================================================

const cloudinaryFileSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "File URL is required"),

  publicId: z
    .string()
    .trim()
    .min(1, "Cloudinary public ID is required"),
});

// ============================================================
// PROGRAM DETAILS
// ============================================================

const programDetailsSchema = z.object({
  district: z.string().trim().optional(),

  location: z.string().trim().optional(),

  vdc: z.string().trim().optional(),

  beneficiaries: z.string().trim().optional(),

  donor: z.string().trim().optional(),

  period: z.string().trim().optional(),

  budget: z.string().trim().optional(),
});

// ============================================================
// PROGRAM
// ============================================================

const programSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Program name is required"),

  description: z
    .string()
    .trim()
    .min(1, "Program description is required"),

  overview: z.string().trim().optional(),

  objectives: z
    .array(z.string().trim())
    .optional(),

  activities: z
    .array(z.string().trim())
    .optional(),

  impact: z
    .array(z.string().trim())
    .optional(),

  document: cloudinaryFileSchema.optional(),

  details: programDetailsSchema,
});

// ============================================================
// PROGRAM CATEGORY
// ============================================================

const programCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Category name is required"),

  description: z
    .string()
    .trim()
    .min(1, "Category description is required"),

  image: cloudinaryFileSchema,
});

// ============================================================
// CREATE PROGRAM CATEGORY
// ============================================================

const createProgramSchema = z.object({
  category: programCategorySchema,

  programs: z.array(programSchema),
});

// ============================================================
// UPDATE PROGRAM CATEGORY
// ============================================================

const updateProgramSchema = z.object({
  category: programCategorySchema,

  programs: z.array(programSchema),
});

// ============================================================
// EXPORT
// ============================================================

export {
  cloudinaryFileSchema,
  programDetailsSchema,
  programSchema,
  programCategorySchema,
  createProgramSchema,
  updateProgramSchema,
};