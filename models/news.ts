import mongoose, { Document, Schema } from "mongoose";

export interface INews extends Document {
  category: string;
  title: string;
  description: string;
  date: string;
  image: {
    url: string;
    publicId: string;
  };
  url: string;
  source: string;
}

const newsSchema = new Schema<INews>(
  {
    category: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    date: {
      type: String,
      required: true,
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

    url: {
      type: String,
      required: true,
      trim: true,
    },

    source: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const News = mongoose.model<INews>("News", newsSchema);

export default News;