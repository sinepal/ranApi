import mongoose, { Document, Schema } from "mongoose";

export interface IPublication extends Document {
  type: "book" | "other-book" | "video";

  title: string;
  slug: string;

  projectName?: string;
  fundedBy?: string;
  bookRelated?: string;
  projectImplemented?: string;

  description: string;

  coverImage?: {
    url: string;
    publicId: string;
  } | null;

  focus?: string;
  projectBackground?: string;
  publicationContent?: string;
  significance?: string;

  youtubeUrl?: string;
  videoId?: string;
  available?: boolean;
}

const publicationSchema = new Schema<IPublication>(
  {
    type: {
      type: String,
      enum: ["book", "other-book", "video"],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    projectName: {
      type: String,
      trim: true,
    },

    fundedBy: {
      type: String,
      trim: true,
    },

    bookRelated: {
      type: String,
      trim: true,
    },

    projectImplemented: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    coverImage: {
      url: {
        type: String,
        trim: true,
      },

      publicId: {
        type: String,
        trim: true,
      },
    },

    focus: {
      type: String,
      trim: true,
    },

    projectBackground: {
      type: String,
      trim: true,
    },

    publicationContent: {
      type: String,
      trim: true,
    },

    significance: {
      type: String,
      trim: true,
    },

    youtubeUrl: {
      type: String,
      trim: true,
    },

    videoId: {
      type: String,
      trim: true,
    },

    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Publication = mongoose.model<IPublication>(
  "Publication",
  publicationSchema
);

export default Publication;