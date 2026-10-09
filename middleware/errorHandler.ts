import type { NextFunction, Request, Response } from "express";

const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error("Server error:", error);

  res.status(500).json({
    message: "Internal server error",
  });
};

export default errorHandler;