import cloudinary from "../config/cloudinary.js";

const deleteFromCloudinary = async (
  publicId: string,
  resourceType: "image" | "raw"
): Promise<void> => {
  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};

export default deleteFromCloudinary;