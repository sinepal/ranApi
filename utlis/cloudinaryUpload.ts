
import type { UploadApiResponse } from "cloudinary";
import { Readable } from "stream";

import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (
  buffer: Buffer,
  folder: string,
  resourceType: "image" | "raw",
  publicId?: string,
  filenameOverride?: string
): Promise<UploadApiResponse> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,

        ...(publicId ? { public_id: publicId } : {}),

        ...(filenameOverride
          ? { filename_override: filenameOverride }
          : {}),
      },
      (error, result) => {
        if (error) {
          reject(error);
          return;
        }

        if (!result) {
          reject(new Error("Cloudinary upload failed"));
          return;
        }

        resolve(result);
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

export default uploadToCloudinary;
