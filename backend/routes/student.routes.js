import express from "express";
import { authenticate } from "../middlewares/auth.js";
import { getMe, updateMe } from "../controller/student.controller.js";
import { validateBody } from "../middlewares/validate.js";
import { updateStudentProfileSchema } from "../src/schemas.js";

const router = express.Router();

// Get own profile
router.get("/me", authenticate, getMe);

// Update own profile
router.put(
  "/me",
  authenticate,
  validateBody(updateStudentProfileSchema),
  updateMe
);

export default router;
