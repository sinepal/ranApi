import type { Request, Response } from "express";

import Program from "../models/program.js";

import deleteFromCloudinary from "../utlis/cloudinaryDelete.js";

// ============================================================
// GENERATE SLUG
// ============================================================

const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

// ============================================================
// GET ALL PROGRAM CATEGORIES
// GET /api/programs
// ============================================================

const getPrograms = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const programs = await Program.find()
      .sort({ createdAt: -1 })
      .exec();

    res.status(200).json({
      programs,
    });
  } catch (error) {
    console.error("Get programs error:", error);

    res.status(500).json({
      message: "Failed to fetch programs",
    });
  }
};

// ============================================================
// GET SINGLE PROGRAM CATEGORY
// GET /api/programs/:id
// ============================================================

const getProgram = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const program = await Program.findById(id).exec();

    if (!program) {
      res.status(404).json({
        message: "Program category not found",
      });

      return;
    }

    res.status(200).json({
      program,
    });
  } catch (error) {
    console.error("Get program category error:", error);

    res.status(500).json({
      message: "Failed to fetch program category",
    });
  }
};

// ============================================================
// GET SINGLE PROGRAM BY CATEGORY SLUG + PROGRAM SLUG
// GET /api/programs/:categorySlug/:programSlug
// PUBLIC
// ============================================================

const getProgramBySlug = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const categorySlug = req.params.categorySlug as string;
    const programSlug = req.params.programSlug as string;

    const categoryDocument = await Program.findOne({
      "category.slug": categorySlug,
      "programs.slug": programSlug,
    }).exec();

    if (!categoryDocument) {
      res.status(404).json({
        message: "Program not found",
      });

      return;
    }

    const selectedProgram = categoryDocument.programs.find(
      (item) => item.slug === programSlug
    );

    if (!selectedProgram) {
      res.status(404).json({
        message: "Program not found",
      });

      return;
    }

    res.status(200).json({
      category: categoryDocument.category,
      program: selectedProgram,
    });
  } catch (error) {
    console.error("Get program by slug error:", error);

    res.status(500).json({
      message: "Failed to fetch program",
    });
  }
};

// ============================================================
// CREATE PROGRAM CATEGORY
// POST /api/programs
// ADMIN ONLY
// ============================================================

const createProgram = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { category, programs } = req.body;

    // Generate category slug from category name
    const categorySlug = generateSlug(category.name);

    const existingCategory = await Program.findOne({
      "category.slug": categorySlug,
    }).exec();

    if (existingCategory) {
      res.status(409).json({
        message:
          "A program category with this slug already exists",
      });

      return;
    }

    // Generate program slugs from program names
    const programsWithSlugs = programs.map(
      (item: {
        name: string;
        description: string;
        overview?: string;
        objectives?: string[];
        activities?: string[];
        impact?: string[];
        document?: {
          url: string;
          publicId: string;
        };
        details: object;
      }) => ({
        ...item,
        slug: generateSlug(item.name),
      })
    );

    // Check duplicate program slugs
    const programSlugs = programsWithSlugs.map(
      (item: { slug: string }) => item.slug
    );

    const uniqueProgramSlugs = new Set(programSlugs);

    if (programSlugs.length !== uniqueProgramSlugs.size) {
      res.status(409).json({
        message: "Duplicate program slugs are not allowed",
      });

      return;
    }

    const program = await Program.create({
      category: {
        ...category,
        slug: categorySlug,
      },
      programs: programsWithSlugs,
    });

    res.status(201).json({
      message: "Program category created successfully",
      program,
    });
  } catch (error) {
    console.error(
      "Create program category error:",
      error
    );

    res.status(500).json({
      message: "Failed to create program category",
    });
  }
};

// ============================================================
// UPDATE PROGRAM CATEGORY
// PUT /api/programs/:id
// ADMIN ONLY
// ============================================================

const updateProgram = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { category } = req.body;

    const programCategory = await Program.findById(id).exec();

    if (!programCategory) {
      res.status(404).json({
        message: "Program category not found",
      });

      return;
    }

    // Generate category slug from category name
    const categorySlug = generateSlug(category.name);

    if (categorySlug !== programCategory.category.slug) {
      const existingCategory = await Program.findOne({
        "category.slug": categorySlug,
        _id: { $ne: id },
      }).exec();

      if (existingCategory) {
        res.status(409).json({
          message:
            "A program category with this slug already exists",
        });

        return;
      }
    }

    // Keep old image before updating
    const oldImage = programCategory.category.image;
    const newImage = category.image;

    // Update category with generated slug
    programCategory.category = {
      ...category,
      slug: categorySlug,
    };

    await programCategory.save();

    // Delete old category image if a new image was uploaded
    if (
      oldImage &&
      newImage &&
      oldImage.publicId !== newImage.publicId
    ) {
      await deleteFromCloudinary(
        oldImage.publicId,
        "image"
      );
    }

    res.status(200).json({
      message: "Program category updated successfully",
      program: programCategory,
    });
  } catch (error) {
    console.error(
      "Update program category error:",
      error
    );

    res.status(500).json({
      message: "Failed to update program category",
    });
  }
};

// ============================================================
// DELETE PROGRAM CATEGORY
// DELETE /api/programs/:id
// ADMIN ONLY
// ============================================================

const deleteProgram = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const programCategory = await Program.findById(id).exec();

    if (!programCategory) {
      res.status(404).json({
        message: "Program category not found",
      });

      return;
    }

    // ========================================================
    // DELETE CATEGORY IMAGE FROM CLOUDINARY
    // ========================================================

    if (programCategory.category.image) {
      await deleteFromCloudinary(
        programCategory.category.image.publicId,
        "image"
      );
    }

    // ========================================================
    // DELETE ALL PROGRAM DOCUMENTS FROM CLOUDINARY
    // ========================================================

    for (const program of programCategory.programs) {
      if (program.document) {
        await deleteFromCloudinary(
          program.document.publicId,
          "raw"
        );
      }
    }

    // ========================================================
    // DELETE CATEGORY FROM MONGODB
    // ========================================================

    await Program.findByIdAndDelete(id).exec();

    res.status(200).json({
      message: "Program category deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete program category error:",
      error
    );

    res.status(500).json({
      message: "Failed to delete program category",
    });
  }
};

// ============================================================
// ADD PROGRAM TO CATEGORY
// POST /api/programs/:categoryId/programs
// ADMIN ONLY
// ============================================================

const addProgram = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { categoryId } = req.params;

    const programCategory = await Program.findById(
      categoryId
    ).exec();

    if (!programCategory) {
      res.status(404).json({
        message: "Program category not found",
      });

      return;
    }

    const newProgram = req.body;

    // Generate slug from program name
    const programSlug = generateSlug(newProgram.name);

    const existingProgram =
      programCategory.programs.find(
        (item) => item.slug === programSlug
      );

    if (existingProgram) {
      res.status(409).json({
        message:
          "A program with this slug already exists in this category",
      });

      return;
    }

    // Add program with generated slug
    programCategory.programs.push({
      ...newProgram,
      slug: programSlug,
    });

    await programCategory.save();

    const createdProgram =
      programCategory.programs[
        programCategory.programs.length - 1
      ];

    if (!createdProgram) {
      res.status(500).json({
        message:
          "Program was added but could not be retrieved",
      });

      return;
    }

    res.status(201).json({
      message: "Program added successfully",
      program: createdProgram,
    });
  } catch (error) {
    console.error("Add program error:", error);

    res.status(500).json({
      message: "Failed to add program",
    });
  }
};

// ============================================================
// UPDATE PROGRAM INSIDE CATEGORY
// PUT /api/programs/:categoryId/programs/:programId
// ADMIN ONLY
// ============================================================

const updateEmbeddedProgram = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { categoryId, programId } = req.params;

    const programCategory = await Program.findById(
      categoryId
    ).exec();

    if (!programCategory) {
      res.status(404).json({
        message: "Program category not found",
      });

      return;
    }

    const programIndex =
      programCategory.programs.findIndex(
        (item) =>
          item._id?.toString() === programId
      );

    if (programIndex === -1) {
      res.status(404).json({
        message: "Program not found",
      });

      return;
    }

    const existingProgram =
      programCategory.programs[programIndex];

    if (!existingProgram) {
      res.status(404).json({
        message: "Program not found",
      });

      return;
    }

    const updatedProgram = req.body;

    // Generate slug from updated program name
    const updatedSlug = generateSlug(
      updatedProgram.name
    );

    const duplicateProgram =
      programCategory.programs.find(
        (item, index) =>
          index !== programIndex &&
          item.slug === updatedSlug
      );

    if (duplicateProgram) {
      res.status(409).json({
        message:
          "A program with this slug already exists in this category",
      });

      return;
    }

    // ========================================================
    // UPDATE PROGRAM INFORMATION
    // ========================================================

    existingProgram.name =
      updatedProgram.name;

    existingProgram.slug =
      updatedSlug;

    existingProgram.description =
      updatedProgram.description;

    existingProgram.overview =
      updatedProgram.overview;

    existingProgram.objectives =
      updatedProgram.objectives;

    existingProgram.activities =
      updatedProgram.activities;

    existingProgram.impact =
      updatedProgram.impact;

    // ========================================================
    // DELETE OLD DOCUMENT IF A NEW DOCUMENT WAS UPLOADED
    // ========================================================

    if (
      existingProgram.document &&
      updatedProgram.document &&
      existingProgram.document.publicId !==
        updatedProgram.document.publicId
    ) {
      await deleteFromCloudinary(
        existingProgram.document.publicId,
        "raw"
      );
    }

    // ========================================================
    // UPDATE DOCUMENT
    // ========================================================

    existingProgram.document =
      updatedProgram.document;

    // ========================================================
    // UPDATE DETAILS
    // ========================================================

    existingProgram.details =
      updatedProgram.details;

    await programCategory.save();

    res.status(200).json({
      message: "Program updated successfully",
      program: existingProgram,
    });
  } catch (error) {
    console.error(
      "Update embedded program error:",
      error
    );

    res.status(500).json({
      message: "Failed to update program",
    });
  }
};

// ============================================================
// DELETE PROGRAM FROM CATEGORY
// DELETE /api/programs/:categoryId/programs/:programId
// ADMIN ONLY
// ============================================================

const deleteEmbeddedProgram = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { categoryId, programId } = req.params;

    const programCategory = await Program.findById(
      categoryId
    ).exec();

    if (!programCategory) {
      res.status(404).json({
        message: "Program category not found",
      });

      return;
    }

    const programIndex =
      programCategory.programs.findIndex(
        (item) =>
          item._id?.toString() === programId
      );

    if (programIndex === -1) {
      res.status(404).json({
        message: "Program not found",
      });

      return;
    }

    const existingProgram =
      programCategory.programs[programIndex];

    if (!existingProgram) {
      res.status(404).json({
        message: "Program not found",
      });

      return;
    }

    // ========================================================
    // DELETE PROGRAM DOCUMENT FROM CLOUDINARY
    // ========================================================

    if (existingProgram.document) {
      await deleteFromCloudinary(
        existingProgram.document.publicId,
        "raw"
      );
    }

    // ========================================================
    // DELETE PROGRAM FROM MONGODB
    // ========================================================

    programCategory.programs.splice(
      programIndex,
      1
    );

    await programCategory.save();

    res.status(200).json({
      message: "Program deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete embedded program error:",
      error
    );

    res.status(500).json({
      message: "Failed to delete program",
    });
  }
};

// ============================================================
// EXPORT
// ============================================================

export {
  getPrograms,
  getProgram,
  getProgramBySlug,
  createProgram,
  updateProgram,
  deleteProgram,
  addProgram,
  updateEmbeddedProgram,
  deleteEmbeddedProgram,
};