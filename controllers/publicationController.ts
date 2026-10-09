
import type { Request, Response } from "express";
import { Types } from "mongoose";

import Publication from "../models/publication.js";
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
// GET ALL PUBLICATIONS
// GET /api/publications
// ============================================================

export const getPublications = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const publications = await Publication.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      publications,
    });
  } catch (error) {
    console.error("Get publications error:", error);

    res.status(500).json({
      message: "Failed to fetch publications",
    });
  }
};

// ============================================================
// GET SINGLE PUBLICATION
// GET /api/publications/:id
// ============================================================

export const getPublication = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const publication = await Publication.findById(id);

    if (!publication) {
      res.status(404).json({
        message: "Publication not found",
      });

      return;
    }

    res.status(200).json({
      publication,
    });
  } catch (error) {
    console.error("Get publication error:", error);

    res.status(500).json({
      message: "Failed to fetch publication",
    });
  }
};

// ============================================================
// CREATE PUBLICATION
// POST /api/publications
// ADMIN ONLY
// ============================================================

export const createPublication = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const publicationData = req.body;

    // Generate slug automatically from title
    const slug = generateSlug(publicationData.title);

    // Check duplicate slug
    const existingPublication =
      await Publication.findOne({
        slug,
      });

    if (existingPublication) {
      res.status(409).json({
        message:
          "A publication with this title already exists",
      });

      return;
    }

    const publication = await Publication.create({
      ...publicationData,
      slug,
    });

    res.status(201).json({
      message: "Publication created successfully",
      publication,
    });
  } catch (error) {
    console.error("Create publication error:", error);

    res.status(400).json({
      message: "Failed to create publication",
    });
  }
};

// ============================================================
// UPDATE PUBLICATION
// PUT /api/publications/:id
// ADMIN ONLY
// ============================================================

export const updatePublication = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    // Make sure the ID is a string
    const publicationId =
      typeof id === "string" ? id : id?.[0];

    if (
      !publicationId ||
      !Types.ObjectId.isValid(publicationId)
    ) {
      res.status(400).json({
        message: "Invalid publication ID",
      });

      return;
    }

    const publication =
      await Publication.findById(publicationId);

    if (!publication) {
      res.status(404).json({
        message: "Publication not found",
      });

      return;
    }

    const oldCoverImage = publication.coverImage;

    // Generate slug automatically from title
    const slug = generateSlug(req.body.title);

    // Check if another publication already uses this slug
    const existingPublication =
      await Publication.findOne({
        slug,
        _id: {
          $ne: new Types.ObjectId(publicationId),
        },
      });

    if (existingPublication) {
      res.status(409).json({
        message:
          "A publication with this title already exists",
      });

      return;
    }

    // ========================================================
    // UPDATE PUBLICATION
    // ========================================================

    publication.set({
      ...req.body,
      slug,
    });

    await publication.save();

    // ========================================================
    // DELETE OLD COVER IMAGE IF NEW IMAGE WAS UPLOADED
    // ========================================================

    if (
      oldCoverImage?.publicId &&
      req.body.coverImage?.publicId &&
      oldCoverImage.publicId !==
        req.body.coverImage.publicId
    ) {
      try {
        await deleteFromCloudinary(
          oldCoverImage.publicId,
          "image"
        );
      } catch (cloudinaryError) {
        console.error(
          "Failed to delete old publication cover:",
          cloudinaryError
        );
      }
    }

    res.status(200).json({
      message: "Publication updated successfully",
      publication,
    });
  } catch (error) {
    console.error("Update publication error:", error);

    res.status(400).json({
      message: "Failed to update publication",
    });
  }
};

// ============================================================
// DELETE PUBLICATION
// DELETE /api/publications/:id
// ADMIN ONLY
// ============================================================

export const deletePublication = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const publication = await Publication.findById(id);

    if (!publication) {
      res.status(404).json({
        message: "Publication not found",
      });

      return;
    }

    // ========================================================
    // DELETE COVER IMAGE FROM CLOUDINARY
    // ========================================================

    if (publication.coverImage?.publicId) {
      try {
        await deleteFromCloudinary(
          publication.coverImage.publicId,
          "image"
        );
      } catch (cloudinaryError) {
        console.error(
          "Failed to delete publication cover from Cloudinary:",
          cloudinaryError
        );
      }
    }

    // ========================================================
    // DELETE PUBLICATION FROM MONGODB
    // ========================================================

    await publication.deleteOne();

    res.status(200).json({
      message: "Publication deleted successfully",
    });
  } catch (error) {
    console.error("Delete publication error:", error);

    res.status(500).json({
      message: "Failed to delete publication",
    });
  }
};
