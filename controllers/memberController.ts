import type { Request, Response } from "express";

import Member from "../models/member.js";
import deleteFromCloudinary from "../utlis/cloudinaryDelete.js";

// Get all members
export const getMembers = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });

    res.status(200).json({ members });
  } catch (error) {
    console.error("Get members error:", error);

    res.status(500).json({
      message: "Failed to fetch members",
    });
  }
};

// Get single member
export const getMember = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      res.status(404).json({
        message: "Member not found",
      });
      return;
    }

    res.status(200).json({ member });
  } catch (error) {
    console.error("Get member error:", error);

    res.status(500).json({
      message: "Failed to fetch member",
    });
  }
};

// Create member
export const createMember = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      name,
      position,
      type,
      experience,
      qualification,
      image,
      expertise,
      description,
    } = req.body;

    const member = await Member.create({
      name,
      position,
      type,
      experience,
      qualification,
      image,
      expertise,
      description,
    });

    res.status(201).json({
      message: "Member created successfully",
      member,
    });
  } catch (error) {
    console.error("Create member error:", error);

    res.status(500).json({
      message: "Failed to create member",
    });
  }
};

// Update member
export const updateMember = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      res.status(404).json({
        message: "Member not found",
      });
      return;
    }

    const {
      name,
      position,
      type,
      experience,
      qualification,
      image,
      expertise,
      description,
    } = req.body;

    const oldImagePublicId = member.image?.publicId;
    const newImagePublicId = image?.publicId;

    member.name = name ?? member.name;
    member.position = position ?? member.position;
    member.type = type ?? member.type;
    member.experience = experience ?? member.experience;
    member.qualification =
      qualification ?? member.qualification;
    member.image = image ?? member.image;
    member.expertise = expertise ?? member.expertise;
    member.description =
      description ?? member.description;

    await member.save();

    // Delete old Cloudinary image only when a new image was provided
    // and it is different from the old image.
    if (
      image &&
      oldImagePublicId &&
      newImagePublicId &&
      oldImagePublicId !== newImagePublicId
    ) {
      try {
        await deleteFromCloudinary(
          oldImagePublicId,
          "image"
        );
      } catch (cloudinaryError) {
        console.error(
          "Failed to delete old member image from Cloudinary:",
          cloudinaryError
        );
      }
    }

    res.status(200).json({
      message: "Member updated successfully",
      member,
    });
  } catch (error) {
    console.error("Update member error:", error);

    res.status(500).json({
      message: "Failed to update member",
    });
  }
};

// Delete member
export const deleteMember = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      res.status(404).json({
        message: "Member not found",
      });
      return;
    }

    // Delete member image from Cloudinary
    if (member.image?.publicId) {
      try {
        await deleteFromCloudinary(
          member.image.publicId,
          "image"
        );
      } catch (cloudinaryError) {
        console.error(
          "Failed to delete member image from Cloudinary:",
          cloudinaryError
        );
      }
    }

    await member.deleteOne();

    res.status(200).json({
      message: "Member deleted successfully",
    });
  } catch (error) {
    console.error("Delete member error:", error);

    res.status(500).json({
      message: "Failed to delete member",
    });
  }
};