import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { upsertSlot, listSlots } from "../controller/timetable.controller.js";
import { validateBody, validateQuery } from "../middlewares/validate.js";
import { upsertSlotSchema, listQuerySchema } from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

// Create slot with uniqueness per class/day/period
router.post("/", validateBody(upsertSlotSchema), upsertSlot);

// List by class and day
router.get("/", validateQuery(listQuerySchema), listSlots);

export default router;
