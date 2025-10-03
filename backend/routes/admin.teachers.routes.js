import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { assignTeacher } from "../controller/teachers.controller.js";
import { validateBody } from "../middlewares/validate.js";
import { assignTeacherSchema } from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

// Assign teacher to course
router.post("/assign", validateBody(assignTeacherSchema), assignTeacher);

export default router;
