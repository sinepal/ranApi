
import mongoose, { Document, Schema } from "mongoose";

export interface IAppreciation extends Document {
  sn: number;
  name: string;
  year: string;
  recognition: string;
  awardedFor: string;
  file?: {
    url: string;
    publicId: string;
  } | null;
}

const appreciationSchema = new Schema<IAppreciation>(
  {
    sn: {
      type: Number,
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    year: {
      type: String,
      required: true,
      trim: true,
    },

    recognition: {
      type: String,
      required: true,
      trim: true,
    },

    awardedFor: {
      type: String,
      required: true,
      trim: true,
    },

    file: {
      url: {
        type: String,
        trim: true,
      },
      publicId: {
        type: String,
        trim: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

const Appreciation = mongoose.model<IAppreciation>(
  "Appreciation",
  appreciationSchema
);

export default Appreciation;
