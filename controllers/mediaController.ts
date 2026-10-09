import type { Request, Response } from "express";

import Media from "../models/media.js";
import deleteFromCloudinary from "../utlis/cloudinaryDelete.js";

export const getMedia = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const media = await Media.find().sort({
      createdAt: -1,
    });

    res.status(200).json({ media });
  } catch (error) {
    console.error("Get media error:", error);

    res.status(500).json({
      message: "Failed to fetch media",
    });
  }
};

export const getMediaItem = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const media = await Media.findById(req.params.id);

    if (!media) {
      res.status(404).json({
        message: "Media not found",
      });
      return;
    }

    res.status(200).json({
      media,
    });
  } catch (error) {
    console.error("Get media item error:", error);

    res.status(500).json({
      message: "Failed to fetch media item",
    });
  }
};

export const createMedia = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { image } = req.body;

    const media = await Media.create({
      image,
    });

    res.status(201).json({
      message: "Media added successfully",
      media,
    });
  } catch (error) {
    console.error("Create media error:", error);

    res.status(400).json({
      message: "Failed to add media",
    });
  }
};

export const deleteMedia = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const media = await Media.findById(req.params.id);

    if (!media) {
      res.status(404).json({
        message: "Media not found",
      });
      return;
    }

    if (media.image?.publicId) {
      try {
        await deleteFromCloudinary(
          media.image.publicId,
          "image"
        );
      } catch (cloudinaryError) {
        console.error(
          "Failed to delete media image from Cloudinary:",
          cloudinaryError
        );
      }
    }

    await media.deleteOne();

    res.status(200).json({
      message: "Media deleted successfully",
    });
  } catch (error) {
    console.error("Delete media error:", error);

    res.status(500).json({
      message: "Failed to delete media",
    });
  }
};