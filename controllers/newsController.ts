import type { Request, Response } from "express";
import News from "../models/news.js";
import deleteFromCloudinary from "../utlis/cloudinaryDelete.js";

export const getNews = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const news = await News.find().sort({ createdAt: -1 });

    res.status(200).json({
      news,
    });
  } catch (error) {
    console.error("Get news error:", error);

    res.status(500).json({
      message: "Failed to fetch news",
    });
  }
};

export const getSingleNews = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const news = await News.findById(req.params.id);

    if (!news) {
      res.status(404).json({
        message: "News not found",
      });
      return;
    }

    res.status(200).json({
      news,
    });
  } catch (error) {
    console.error("Get single news error:", error);

    res.status(500).json({
      message: "Failed to fetch news",
    });
  }
};

export const createNews = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      category,
      title,
      description,
      date,
      image,
      url,
      source,
    } = req.body;

    if (
      !category ||
      !title ||
      !description ||
      !date ||
      !image?.url ||
      !image?.publicId ||
      !url ||
      !source
    ) {
      res.status(400).json({
        message:
          "Category, title, description, date, image, URL and source are required",
      });
      return;
    }

    const news = await News.create({
      category,
      title,
      description,
      date,
      image: {
        url: image.url,
        publicId: image.publicId,
      },
      url,
      source,
    });

    res.status(201).json({
      message: "News created successfully",
      news,
    });
  } catch (error) {
    console.error("Create news error:", error);

    res.status(500).json({
      message: "Failed to create news",
    });
  }
};

export const updateNews = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      category,
      title,
      description,
      date,
      image,
      url,
      source,
    } = req.body;

    const news = await News.findById(req.params.id);

    if (!news) {
      res.status(404).json({
        message: "News not found",
      });
      return;
    }

    if (category !== undefined) {
      news.category = category;
    }

    if (title !== undefined) {
      news.title = title;
    }

    if (description !== undefined) {
      news.description = description;
    }

    if (date !== undefined) {
      news.date = date;
    }

    if (url !== undefined) {
      news.url = url;
    }

    if (source !== undefined) {
      news.source = source;
    }

    if (image) {
      if (!image.url || !image.publicId) {
        res.status(400).json({
          message: "Image URL and image public ID are required",
        });
        return;
      }

      if (news.image.publicId !== image.publicId) {
        await deleteFromCloudinary(news.image.publicId, "image");
      }

      news.image = {
        url: image.url,
        publicId: image.publicId,
      };
    }

    await news.save();

    res.status(200).json({
      message: "News updated successfully",
      news,
    });
  } catch (error) {
    console.error("Update news error:", error);

    res.status(500).json({
      message: "Failed to update news",
    });
  }
};

export const deleteNews = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const news = await News.findById(req.params.id);

    if (!news) {
      res.status(404).json({
        message: "News not found",
      });
      return;
    }

    await deleteFromCloudinary(news.image.publicId, "image");

    await News.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "News deleted successfully",
    });
  } catch (error) {
    console.error("Delete news error:", error);

    res.status(500).json({
      message: "Failed to delete news",
    });
  }
};