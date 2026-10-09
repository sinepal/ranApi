import { Router } from "express";

import {
  login,
  getMe,
  logout,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
import loginRateLimiter from "../middleware/LoginRateLimiter.js";
import validate from "../middleware/validate.js";
import originCheck from "../middleware/originCheck.js";
import { loginSchema } from "../types/authSchemas.js";

const router = Router();

router.post(
  "/login",
  originCheck,
  loginRateLimiter,
  validate(loginSchema),
  login
);

router.get("/me", protect, getMe);

router.post(
  "/logout",
  originCheck,
  logout
);

export default router;