import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { overview } from "../controller/reports.controller.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

router.get("/overview", overview);

export default router;
