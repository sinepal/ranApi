
import mongoose, { Document, Schema } from "mongoose";

export interface IGallery extends Document {
  title: string;
  images: {
    url: string;
    publicId: string;
  }[];
}

const gallerySchema = new Schema<IGallery>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    images: [
      {
        url: {
          type: String,
          required: true,
          trim: true,
        },

        publicId: {
          type: String,
          required: true,
          trim: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Gallery = mongoose.model<IGallery>("Gallery", gallerySchema);

export default Gallery;
