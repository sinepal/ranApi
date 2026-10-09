
import mongoose, { Document, Schema } from "mongoose";

export interface IMember extends Document {
  name: string;
  position: string;
  type: "board" | "consultant";
  experience?: string;
  qualification?: string;
  image: {
    url: string;
    publicId: string;
  };
  expertise?: string;
  description: string;
}

const memberSchema = new Schema<IMember>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    position: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["board", "consultant"],
      required: true,
    },

    experience: {
      type: String,
      trim: true,
    },

    qualification: {
      type: String,
      trim: true,
    },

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

    expertise: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Member = mongoose.model<IMember>("Member", memberSchema);

export default Member;
