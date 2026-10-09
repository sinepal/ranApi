
import type { Request, Response } from "express";

import uploadToCloudinary from "../utlis/cloudinaryUpload.js";

const uploadImage = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        message: "No image file uploaded",
      });
      return;
    }

    const result = await uploadToCloudinary(
      req.file.buffer,
      "ran/images",
      "image"
    );

    res.status(201).json({
      message: "Image uploaded successfully",
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    console.error("Image upload error:", error);

    res.status(500).json({
      message: "Failed to upload image",
    });
  }
};

const uploadDocument = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        message: "No document file uploaded",
      });
      return;
    }

    const originalName = req.file.originalname;

    const result = await uploadToCloudinary(
      req.file.buffer,
      "ran/documents",
      "raw",
      originalName,
      originalName
    );

    res.status(201).json({
      message: "Document uploaded successfully",
      url: result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    console.error("Document upload error:", error);

    res.status(500).json({
      message: "Failed to upload document",
    });
  }
};

export {
  uploadImage,
  uploadDocument,
};
