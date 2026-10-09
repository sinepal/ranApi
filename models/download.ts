
import mongoose, { Document, Schema } from "mongoose";

export interface IDownload extends Document {
  name: string;
  date: string;
  file: {
    url: string;
    publicId: string;
  };
}

const downloadSchema = new Schema<IDownload>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: String,
      required: true,
      trim: true,
    },

    file: {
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

const Download = mongoose.model<IDownload>(
  "Download",
  downloadSchema
);

export default Download;
