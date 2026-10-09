import mongoose, { Document, Schema } from "mongoose";

export interface IMedia extends Document {
  image: {
    url: string;
    publicId: string;
  };
}

const mediaSchema = new Schema<IMedia>(
  {
    image: {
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
  },
  {
    timestamps: true,
  }
);

const Media = mongoose.model<IMedia>("Media", mediaSchema);

export default Media;