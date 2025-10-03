import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { createItem, orderItem } from "../controller/canteen.controller.js";
import { validateBody } from "../middlewares/validate.js";
import { canteenCreateItemSchema, canteenOrderSchema } from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

router.post("/items", validateBody(canteenCreateItemSchema), createItem);

router.post("/order", validateBody(canteenOrderSchema), orderItem);

export default router;
