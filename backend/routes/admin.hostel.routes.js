import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { allocate, release } from "../controller/hostel.controller.js";
import {
  validateBody,
  validateObjectIdParams,
} from "../middlewares/validate.js";
import { hostelAdjustSchema } from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

router.post(
  "/:id/allocate",
  validateObjectIdParams("id"),
  validateBody(hostelAdjustSchema),
  allocate
);

router.post(
  "/:id/release",
  validateObjectIdParams("id"),
  validateBody(hostelAdjustSchema),
  release
);

export default router;
