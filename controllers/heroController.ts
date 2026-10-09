import type { Request, Response } from "express";
import Hero from "../models/hero.js";
import deleteFromCloudinary from "../utlis/cloudinaryDelete.js";

export const getHeroes = async (_req: Request, res: Response): Promise<void> => {
  try {
    const heroes = await Hero.find().sort({ createdAt: 1 });

    res.status(200).json({
      heroes,
    });
  } catch (error) {
    console.error("Get heroes error:", error);

    res.status(500).json({
      message: "Failed to fetch hero slides",
    });
  }
};

export const getHero = async (req: Request, res: Response): Promise<void> => {
  try {
    const hero = await Hero.findById(req.params.id);

    if (!hero) {
      res.status(404).json({
        message: "Hero slide not found",
      });
      return;
    }

    res.status(200).json({
      hero,
    });
  } catch (error) {
    console.error("Get hero error:", error);

    res.status(500).json({
      message: "Failed to fetch hero slide",
    });
  }
};

export const createHero = async (req: Request, res: Response): Promise<void> => {
  try {
    const { image, text } = req.body;

    if (!image?.url || !image?.publicId || !text) {
      res.status(400).json({
        message: "Image URL, image public ID and text are required",
      });
      return;
    }

    const hero = await Hero.create({
      image: {
        url: image.url,
        publicId: image.publicId,
      },
      text,
    });

    res.status(201).json({
      message: "Hero slide created successfully",
      hero,
    });
  } catch (error) {
    console.error("Create hero error:", error);

    res.status(500).json({
      message: "Failed to create hero slide",
    });
  }
};

export const updateHero = async (req: Request, res: Response): Promise<void> => {
  try {
    const { image, text } = req.body;

    const hero = await Hero.findById(req.params.id);

    if (!hero) {
      res.status(404).json({
        message: "Hero slide not found",
      });
      return;
    }

    if (text !== undefined) {
      hero.text = text;
    }

    if (image) {
      if (!image.url || !image.publicId) {
        res.status(400).json({
          message: "Image URL and image public ID are required",
        });
        return;
      }

      if (hero.image.publicId !== image.publicId) {
        await deleteFromCloudinary(hero.image.publicId, "image");
      }

      hero.image = {
        url: image.url,
        publicId: image.publicId,
      };
    }

    await hero.save();

    res.status(200).json({
      message: "Hero slide updated successfully",
      hero,
    });
  } catch (error) {
    console.error("Update hero error:", error);

    res.status(500).json({
      message: "Failed to update hero slide",
    });
  }
};

export const deleteHero = async (req: Request, res: Response): Promise<void> => {
  try {
    const hero = await Hero.findById(req.params.id);

    if (!hero) {
      res.status(404).json({
        message: "Hero slide not found",
      });
      return;
    }

    await deleteFromCloudinary(hero.image.publicId, "image");

    await Hero.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Hero slide deleted successfully",
    });
  } catch (error) {
    console.error("Delete hero error:", error);

    res.status(500).json({
      message: "Failed to delete hero slide",
    });
  }
};