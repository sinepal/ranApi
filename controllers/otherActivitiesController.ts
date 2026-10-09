import mongoose from "mongoose";
import type { Request, Response } from "express";
import OtherActivity from "../models/otherActivity.js";

export const getOtherActivities = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const activities = await OtherActivity.find()
      .sort({ sn: 1 })
      .exec();

    res.status(200).json({
      activities,
    });
  } catch (error) {
    console.error("Get other activities error:", error);

    res.status(500).json({
      message: "Failed to fetch other activities",
    });
  }
};

export const getOtherActivity = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        message: "Invalid activity ID",
      });
      return;
    }

    const activity = await OtherActivity.findById(id).exec();

    if (!activity) {
      res.status(404).json({
        message: "Other activity not found",
      });
      return;
    }

    res.status(200).json({
      activity,
    });
  } catch (error) {
    console.error("Get other activity error:", error);

    res.status(500).json({
      message: "Failed to fetch other activity",
    });
  }
};

export const createOtherActivity = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      sn,
      activity,
      district,
      vdcs,
      beneficiaries,
      duration,
      fund,
      sourceOfFund,
    } = req.body;

    const existingActivity = await OtherActivity.findOne({
      sn,
    }).exec();

    if (existingActivity) {
      res.status(409).json({
        message: `An activity with serial number ${sn} already exists`,
      });
      return;
    }

    const newActivity = await OtherActivity.create({
      sn,
      activity,
      district,
      vdcs,
      beneficiaries,
      duration,
      fund,
      sourceOfFund,
    });

    res.status(201).json({
      message: "Other activity created successfully",
      activity: newActivity,
    });
  } catch (error) {
    console.error("Create other activity error:", error);

    res.status(500).json({
      message: "Failed to create other activity",
    });
  }
};

export const updateOtherActivity = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        message: "Invalid activity ID",
      });
      return;
    }

    const {
      sn,
      activity,
      district,
      vdcs,
      beneficiaries,
      duration,
      fund,
      sourceOfFund,
    } = req.body;

    const existingActivity =
      await OtherActivity.findById(id).exec();

    if (!existingActivity) {
      res.status(404).json({
        message: "Other activity not found",
      });
      return;
    }

    if (
      sn !== undefined &&
      sn !== existingActivity.sn
    ) {
      const duplicateActivity =
        await OtherActivity.findOne({
          sn,
          _id: {
            $ne: existingActivity._id,
          },
        }).exec();

      if (duplicateActivity) {
        res.status(409).json({
          message: `An activity with serial number ${sn} already exists`,
        });
        return;
      }
    }

    existingActivity.sn = sn;
    existingActivity.activity = activity;
    existingActivity.district = district;
    existingActivity.vdcs = vdcs;
    existingActivity.beneficiaries = beneficiaries;
    existingActivity.duration = duration;
    existingActivity.fund = fund;
    existingActivity.sourceOfFund = sourceOfFund;

    await existingActivity.save();

    res.status(200).json({
      message: "Other activity updated successfully",
      activity: existingActivity,
    });
  } catch (error) {
    console.error("Update other activity error:", error);

    res.status(500).json({
      message: "Failed to update other activity",
    });
  }
};

export const deleteOtherActivity = async (
  req: Request<{ id: string }>,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({
        message: "Invalid activity ID",
      });
      return;
    }

    const activity =
      await OtherActivity.findByIdAndDelete(id).exec();

    if (!activity) {
      res.status(404).json({
        message: "Other activity not found",
      });
      return;
    }

    res.status(200).json({
      message: "Other activity deleted successfully",
      activity,
    });
  } catch (error) {
    console.error("Delete other activity error:", error);

    res.status(500).json({
      message: "Failed to delete other activity",
    });
  }
};