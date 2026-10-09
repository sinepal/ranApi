// this is not used in anywhere so it is just exist here 
import mongoose from "mongoose";

export interface IProgramCategory {
  name: string;
  slug: string;
  description: string;
  image: string;
}

const programCategorySchema = new mongoose.Schema<IProgramCategory>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

/*
  Category slug must be unique.

  Example:
  agriculture-livelihood
  education-related-activities
  wash-environment
*/
programCategorySchema.index(
  {
    slug: 1,
  },
  {
    unique: true,
  }
);

const ProgramCategory = mongoose.model<IProgramCategory>(
  "ProgramCategory",
  programCategorySchema
);

export default ProgramCategory;