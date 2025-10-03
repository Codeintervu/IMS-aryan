import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { validateBody, validateQuery } from "../middlewares/validate.js";
import {
  createAdmission,
  updateAdmissionStatus,
  listAdmissions,
  admissionsSummary,
} from "../controller/admissions.controller.js";
import {
  createAdmissionSchema,
  updateAdmissionStatusSchema,
  admissionFilterSchema,
} from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

// Create admission (pending by default)
router.post("/", validateBody(createAdmissionSchema), createAdmission);

// Approve or reject
router.post(
  "/:id/status",
  validateBody(updateAdmissionStatusSchema),
  updateAdmissionStatus
);

// Filtered list with paging
router.get("/", validateQuery(admissionFilterSchema), listAdmissions);

// Summary counts by status
router.get("/summary", admissionsSummary);

export default router;
