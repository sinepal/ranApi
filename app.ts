import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

import authRoutes from "./routes/authRoutes.js";
import programRoutes from "./routes/programRoutes.js";
import otherActivitiesRoutes from "./routes/otherActivitiesRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";
import mediaRoutes from "./routes/mediaRoutes.js";
import publicationRoutes from "./routes/publicationRoutes.js";
import appreciationRoutes from "./routes/appreciationRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import downloadRoutes from "./routes/downloadRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import heroRoutes from "./routes/heroRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import uploadRoutes from "./routes/uploadRoutes.js";

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://righttoaccessnepal.org.np",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(helmet());
app.use(express.json());
app.use(cookieParser());

app.get("/", (_req, res) => {
  res.json({
    message: "Right to Access Nepal API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/programs", programRoutes);
app.use("/api/other-activities", otherActivitiesRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/publications", publicationRoutes);
app.use("/api/appreciations", appreciationRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/downloads", downloadRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/heroes", heroRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/uploads", uploadRoutes);
// Global error handler
app.use(errorHandler);
export default app;