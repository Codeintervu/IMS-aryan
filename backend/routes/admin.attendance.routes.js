import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { bulkMark, summary } from "../controller/attendance.controller.js";
import { validateBody, validateQuery } from "../middlewares/validate.js";
import { attendanceBulkSchema, listQuerySchema } from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

// Bulk mark attendance for a date
router.post("/bulk", validateBody(attendanceBulkSchema), bulkMark);

// Summary for a date
router.get("/summary", validateQuery(listQuerySchema), summary);

export default router;
