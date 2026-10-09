
import type { Request, Response } from "express";

import Appreciation from "../models/appreciation.js";
import deleteFromCloudinary from "../utlis/cloudinaryDelete.js";

export const getAppreciations = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const appreciations = await Appreciation.find().sort({ sn: 1 });

    res.status(200).json({
      appreciations,
    });
  } catch (error) {
    console.error("Get appreciations error:", error);

    res.status(500).json({
      message: "Failed to fetch appreciations",
    });
  }
};

export const getAppreciation = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const appreciation = await Appreciation.findById(req.params.id);

    if (!appreciation) {
      res.status(404).json({
        message: "Appreciation not found",
      });
      return;
    }

    res.status(200).json({
      appreciation,
    });
  } catch (error) {
    console.error("Get appreciation error:", error);

    res.status(500).json({
      message: "Failed to fetch appreciation",
    });
  }
};

export const createAppreciation = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const lastAppreciation = await Appreciation.findOne()
      .sort({ sn: -1 })
      .select("sn");

    const nextSn = lastAppreciation
      ? lastAppreciation.sn + 1
      : 1;

    const appreciation = await Appreciation.create({
      ...req.body,
      sn: nextSn,
    });

    res.status(201).json({
      message: "Appreciation created successfully",
      appreciation,
    });
  } catch (error) {
    console.error("Create appreciation error:", error);

    res.status(400).json({
      message: "Failed to create appreciation",
    });
  }
};

export const updateAppreciation = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const appreciation = await Appreciation.findById(req.params.id);

    if (!appreciation) {
      res.status(404).json({
        message: "Appreciation not found",
      });
      return;
    }

    const oldFile = appreciation.file;

    // Keep the existing S.N.
    const { sn: _sn, ...updateData } = req.body;

    appreciation.set(updateData);

    await appreciation.save();

    if (
      oldFile?.publicId &&
      req.body.file?.publicId &&
      oldFile.publicId !== req.body.file.publicId
    ) {
      try {
        await deleteFromCloudinary(oldFile.publicId, "raw");
      } catch (cloudinaryError) {
        console.error(
          "Failed to delete old appreciation file from Cloudinary:",
          cloudinaryError
        );
      }
    }

    res.status(200).json({
      message: "Appreciation updated successfully",
      appreciation,
    });
  } catch (error) {
    console.error("Update appreciation error:", error);

    res.status(400).json({
      message: "Failed to update appreciation",
    });
  }
};

export const deleteAppreciation = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const appreciation = await Appreciation.findById(req.params.id);

    if (!appreciation) {
      res.status(404).json({
        message: "Appreciation not found",
      });
      return;
    }

    if (appreciation.file?.publicId) {
      try {
        await deleteFromCloudinary(
          appreciation.file.publicId,
          "raw"
        );
      } catch (cloudinaryError) {
        console.error(
          "Failed to delete appreciation file from Cloudinary:",
          cloudinaryError
        );
      }
    }

    await appreciation.deleteOne();

    res.status(200).json({
      message: "Appreciation deleted successfully",
    });
  } catch (error) {
    console.error("Delete appreciation error:", error);

    res.status(500).json({
      message: "Failed to delete appreciation",
    });
  }
};