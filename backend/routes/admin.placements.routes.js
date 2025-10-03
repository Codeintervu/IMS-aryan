import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import {
  createPlacement,
  updatePlacementStatus,
} from "../controller/placements.controller.js";
import {
  validateBody,
  validateObjectIdParams,
} from "../middlewares/validate.js";
import {
  createPlacementSchema,
  updatePlacementStatusSchema,
} from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

router.post("/", validateBody(createPlacementSchema), createPlacement);

router.post(
  "/:id/status",
  validateObjectIdParams("id"),
  validateBody(updatePlacementStatusSchema),
  updatePlacementStatus
);

export default router;
