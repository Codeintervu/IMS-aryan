import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import {
  upsertMarksheet,
  getGrade,
} from "../controller/marksheet.controller.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

// Create or update a marksheet (unique per student+courseCode)
router.post("/", upsertMarksheet);

// Grade calculation helper
router.get("/:id/grade", getGrade);

export default router;
