import mongoose, { Document, Schema } from "mongoose";

export interface IOtherActivity extends Document {
  sn: number;
  activity: string;
  district: string;
  vdcs: string;
  beneficiaries: string;
  duration: string;
  fund: string;
  sourceOfFund: string;
}

const otherActivitySchema = new Schema<IOtherActivity>(
  {
    sn: {
      type: Number,
      required: true,
    },

    activity: {
      type: String,
      required: true,
      trim: true,
    },

    district: {
      type: String,
      required: true,
      trim: true,
    },

    vdcs: {
      type: String,
      required: true,
      trim: true,
    },

    beneficiaries: {
      type: String,
      required: true,
      trim: true,
    },

    duration: {
      type: String,
      required: true,
      trim: true,
    },

    fund: {
      type: String,
      required: true,
      trim: true,
    },

    sourceOfFund: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const OtherActivity = mongoose.model<IOtherActivity>(
  "OtherActivity",
  otherActivitySchema
);

export default OtherActivity;