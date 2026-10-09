
import type { Request, Response } from "express";
import Gallery from "../models/gallery.js";
import deleteFromCloudinary from "../utlis/cloudinaryDelete.js";

// =====================================================
// GET ALL GALLERY ALBUMS
// =====================================================

export const getGalleries = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const galleries = await Gallery.find().sort({ createdAt: -1 });

    res.status(200).json({ galleries });
  } catch (error) {
    console.error("Get galleries error:", error);

    res.status(500).json({
      message: "Failed to fetch galleries",
    });
  }
};

// =====================================================
// GET SINGLE GALLERY ALBUM
// =====================================================

export const getGallery = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      res.status(404).json({
        message: "Gallery not found",
      });
      return;
    }

    res.status(200).json({ gallery });
  } catch (error) {
    console.error("Get gallery error:", error);

    res.status(500).json({
      message: "Failed to fetch gallery",
    });
  }
};

// =====================================================
// CREATE GALLERY ALBUM
// =====================================================

export const createGallery = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { title, images } = req.body;

    const gallery = await Gallery.create({
      title,
      images: images || [],
    });

    res.status(201).json({
      message: "Gallery created successfully",
      gallery,
    });
  } catch (error) {
    console.error("Create gallery error:", error);

    res.status(500).json({
      message: "Failed to create gallery",
    });
  }
};

// =====================================================
// UPDATE GALLERY
// =====================================================

export const updateGallery = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { title } = req.body;

    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      res.status(404).json({
        message: "Gallery not found",
      });
      return;
    }

    if (title !== undefined) {
      gallery.title = title;
    }

    await gallery.save();

    res.status(200).json({
      message: "Gallery updated successfully",
      gallery,
    });
  } catch (error) {
    console.error("Update gallery error:", error);

    res.status(500).json({
      message: "Failed to update gallery",
    });
  }
};

// =====================================================
// ADD IMAGES TO GALLERY
// =====================================================

export const addGalleryImages = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { images } = req.body;

    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      res.status(404).json({
        message: "Gallery not found",
      });
      return;
    }

    if (!Array.isArray(images) || images.length === 0) {
      res.status(400).json({
        message: "Images are required",
      });
      return;
    }

    gallery.images.push(...images);

    await gallery.save();

    res.status(200).json({
      message: "Images added successfully",
      gallery,
    });
  } catch (error) {
    console.error("Add gallery images error:", error);

    res.status(500).json({
      message: "Failed to add images",
    });
  }
};

// =====================================================
// DELETE INDIVIDUAL IMAGE
// =====================================================

export const deleteGalleryImage = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      res.status(404).json({
        message: "Gallery not found",
      });
      return;
    }

    const image = gallery.images.find(
      (item) => item.publicId === req.params.publicId
    );

    if (!image) {
      res.status(404).json({
        message: "Image not found",
      });
      return;
    }

    // Delete image from Cloudinary
    await deleteFromCloudinary(image.publicId, "image");

    // Remove image from MongoDB
    gallery.images = gallery.images.filter(
      (item) => item.publicId !== req.params.publicId
    );

    await gallery.save();

    res.status(200).json({
      message: "Image deleted successfully",
      gallery,
    });
  } catch (error) {
    console.error("Delete gallery image error:", error);

    res.status(500).json({
      message: "Failed to delete image",
    });
  }
};

// =====================================================
// DELETE COMPLETE GALLERY ALBUM
// =====================================================

export const deleteGallery = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const gallery = await Gallery.findById(req.params.id);

    if (!gallery) {
      res.status(404).json({
        message: "Gallery not found",
      });
      return;
    }

    // Delete all images from Cloudinary
    for (const image of gallery.images) {
      await deleteFromCloudinary(image.publicId, "image");
    }

    // Delete gallery from MongoDB
    await Gallery.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Gallery deleted successfully",
    });
  } catch (error) {
    console.error("Delete gallery error:", error);

    res.status(500).json({
      message: "Failed to delete gallery",
    });
  }
};
