import type { NextFunction, Request, Response } from "express";

const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://righttoaccessnepal.org.np",
];

const originCheck = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const origin = req.headers.origin;

  // Allow requests that don't contain an Origin header.
  // This is useful for tools such as Postman and server-to-server requests.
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