import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import {
  createEvent,
  registerForEvent,
  unregisterForEvent,
} from "../controller/events.controller.js";
import {
  validateBody,
  validateObjectIdParams,
} from "../middlewares/validate.js";
import { createEventSchema, eventRegisterSchema } from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

router.post("/", validateBody(createEventSchema), createEvent);

router.post(
  "/:id/register",
  validateObjectIdParams("id"),
  validateBody(eventRegisterSchema),
  registerForEvent
);

router.post(
  "/:id/unregister",
  validateObjectIdParams("id"),
  validateBody(eventRegisterSchema),
  unregisterForEvent
);

export default router;
