
import type { NextFunction, Request, Response } from "express";

const allowedOrigins = (process.env.CROSS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const originCheck = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const origin = req.headers.origin;

  // Allow requests without an Origin header.
  if (!origin) {
    next();
    return;
  }

  if (!allowedOrigins.includes(origin)) {
    res.status(403).json({
      message: "Forbidden origin",
    });
    return;
  }

  next();
};

export default originCheck;
