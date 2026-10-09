import type { Request, Response } from "express";

import Download from "../models/download.js";
import deleteFromCloudinary from "../utlis/cloudinaryDelete.js";

// GET ALL DOWNLOADS
export const getDownloads = async (
_req: Request,
res: Response
): Promise<void> => {
try {
const downloads = await Download.find().sort({ createdAt: -1 });


res.status(200).json({ downloads });


} catch (error) {
console.error("Get downloads error:", error);
res.status(500).json({
message: "Failed to fetch downloads",
});
}
};

// GET SINGLE DOWNLOAD
export const getDownload = async (
req: Request,
res: Response
): Promise<void> => {
try {
const download = await Download.findById(req.params.id);


if (!download) {
  res.status(404).json({
    message: "Download not found",
  });
  return;
}

res.status(200).json({ download });


} catch (error) {
console.error("Get download error:", error);
res.status(500).json({
message: "Failed to fetch download",
});
}
};

// CREATE DOWNLOAD
export const createDownload = async (
req: Request,
res: Response
): Promise<void> => {
try {
const { name, date, file } = req.body;

const download = await Download.create({
  name,
  date,
  file,
});

res.status(201).json({
  message: "Download created successfully",
  download,
});


} catch (error) {
console.error("Create download error:", error);
res.status(500).json({
message: "Failed to create download",
});
}
};

// UPDATE DOWNLOAD
export const updateDownload = async (
req: Request,
res: Response
): Promise<void> => {
try {
const { name, date, file } = req.body
const download = await Download.findById(req.params.id);

if (!download) {
  res.status(404).json({
    message: "Download not found",
  });
  return;
}

if (name !== undefined) {
  download.name = name;
}

if (date !== undefined) {
  download.date = date;
}

// Replace document file if a new file was provided
if (file !== undefined) {
  if (!file.url || !file.publicId) {
    res.status(400).json({
      message: "Invalid file data",
    });
    return;
  }

  const oldPublicId = download.file.publicId;

  download.file = {
    url: file.url,
    publicId: file.publicId,
  };

  await download.save();

  // Delete the old PDF from Cloudinary
  if (oldPublicId && oldPublicId !== file.publicId) {
    try {
      await deleteFromCloudinary(oldPublicId, "raw");
    } catch (cloudinaryError) {
      console.error(
        "Failed to delete old document from Cloudinary:",
        cloudinaryError
      );
    }
  }

  res.status(200).json({
    message: "Download updated successfully",
    download,
  });

  return;
}

await download.save();

res.status(200).json({
  message: "Download updated successfully",
  download,
});


} catch (error) {
console.error("Update download error:", error);
res.status(500).json({
message: "Failed to update download",
});
}
};

// DELETE DOWNLOAD
export const deleteDownload = async (
req: Request,
res: Response
): Promise<void> => {
try {
const download = await Download.findById(req.params.id);


if (!download) {
  res.status(404).json({
    message: "Download not found",
  });
  return;
}

await deleteFromCloudinary(download.file.publicId, "raw");

await Download.findByIdAndDelete(req.params.id);

res.status(200).json({
  message: "Download deleted successfully",
});


} catch (error) {
console.error("Delete download error:", error);
res.status(500).json({
message: "Failed to delete download",
});
}
};
