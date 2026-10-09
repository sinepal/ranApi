import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import Admin from "../models/admin.js";

interface JwtPayload {
  id: string;
}

const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = req.cookies.token;

    if (!token) {
      res.status(401).json({
        message: "Not authorized. Please login.",
      });
      return;
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not defined in .env");
    }

    const decoded = jwt.verify(token, jwtSecret) as JwtPayload;

    const admin = await Admin.findById(decoded.id);

    if (!admin) {
      res.status(401).json({
        message: "Not authorized. Admin not found.",
      });
      return;
    }

    req.admin = admin;

    next();
  } catch (error) {
    console.error("Authentication error:", error);

    res.status(401).json({
      message: "Not authorized. Invalid or expired token.",
    });
  }
};

export default protect;