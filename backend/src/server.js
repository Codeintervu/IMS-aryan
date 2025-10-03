import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

// Routers
import authRoutes from "../routes/auth.routes.js";
import studentRoutes from "../routes/student.routes.js";
import adminRoutes from "../routes/admin.routes.js";
import connectDB from "../db/db.js";
import { mountSwagger } from "./swagger.js";
import { notFound, errorHandler } from "../middlewares/errors.js";
dotenv.config();

const app = express();

const port = process.env.PORT || 4000;
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/admin", adminRoutes);

// Docs
mountSwagger(app);

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error("Missing MONGO_URI in environment");
  process.exit(1);
}

connectDB();

app.listen(port, () => console.log(`API listening on :${port}`));

// 404 and error handlers
app.use(notFound);
app.use(errorHandler);
