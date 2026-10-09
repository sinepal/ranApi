import mongoose, { Types } from "mongoose";

// ============================================================
// CLOUDINARY FILE
// ============================================================

interface ICloudinaryFile {
  url: string;
  publicId: string;
}

// ============================================================
// PROGRAM DETAILS
// ============================================================

interface IProgramDetails {
  district?: string;
  location?: string;
  vdc?: string;
  beneficiaries?: string;
  donor?: string;
  period?: string;
  budget?: string;
}

// ============================================================
// PROGRAM
// ============================================================

interface IProgram {
  _id?: Types.ObjectId;

  name: string;
  slug: string;
  description: string;

  overview?: string;

  objectives?: string[];

  activities?: string[];

  impact?: string[];

  document?: ICloudinaryFile;

  details: IProgramDetails;
}

// ============================================================
// PROGRAM CATEGORY
// ============================================================

interface IProgramCategory {
  name: string;
  slug: string;
  description: string;

  image: ICloudinaryFile;
}

// ============================================================
// PROGRAM CATEGORY DOCUMENT
// ============================================================

interface IProgramCategoryDocument {
  category: IProgramCategory;
  programs: IProgram[];
}

// ============================================================
// CLOUDINARY FILE SCHEMA
// ============================================================

const cloudinaryFileSchema =
  new mongoose.Schema<ICloudinaryFile>(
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
    {
      _id: false,
    }
  );

// ============================================================
// PROGRAM DETAILS SCHEMA
// ============================================================

const programDetailsSchema =
  new mongoose.Schema<IProgramDetails>(
    {
      district: {
        type: String,
        trim: true,
      },

      location: {
        type: String,
        trim: true,
      },

      vdc: {
        type: String,
        trim: true,
      },

      beneficiaries: {
        type: String,
        trim: true,
      },

      donor: {
        type: String,
        trim: true,
      },

      period: {
        type: String,
        trim: true,
      },

      budget: {
        type: String,
        trim: true,
      },
    },
    {
      _id: false,
    }
  );

// ============================================================
// PROGRAM SCHEMA
// ============================================================

const programSchema =
  new mongoose.Schema<IProgram>(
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

      overview: {
        type: String,
        trim: true,
      },

      objectives: {
        type: [String],
        default: undefined,
      },

      activities: {
        type: [String],
        default: undefined,
      },

      impact: {
        type: [String],
        default: undefined,
      },

      // Optional program document
      document: {
        type: cloudinaryFileSchema,
        required: false,
      },

      details: {
        type: programDetailsSchema,
        required: true,
        default: {},
      },
    },
    {
      _id: true,
    }
  );

// ============================================================
// PROGRAM CATEGORY SCHEMA
// ============================================================

const programCategorySchema =
  new mongoose.Schema<IProgramCategory>(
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

      // Required category image
      image: {
        type: cloudinaryFileSchema,
        required: true,
      },
    },
    {
      _id: false,
    }
  );

// ============================================================
// PROGRAM CATEGORY DOCUMENT SCHEMA
// ============================================================

const programCategoryDocumentSchema =
  new mongoose.Schema<IProgramCategoryDocument>(
    {
      category: {
        type: programCategorySchema,
        required: true,
      },

      programs: {
        type: [programSchema],
        default: [],
      },
    },
    {
      timestamps: true,
    }
  );

// ============================================================
// MODEL
// ============================================================

const Program = mongoose.model<IProgramCategoryDocument>(
  "Program",
  programCategoryDocumentSchema
);

// ============================================================
// EXPORT
// ============================================================

export type {
  ICloudinaryFile,
  IProgramDetails,
  IProgram,
  IProgramCategory,
  IProgramCategoryDocument,
};

export default Program;