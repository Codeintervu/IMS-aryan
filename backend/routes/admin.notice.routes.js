import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import {
  createNotice,
  publishNotice,
  unpublishNotice,
} from "../controller/notice.controller.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

router.post("/", createNotice);

router.post("/:id/publish", publishNotice);

router.post("/:id/unpublish", unpublishNotice);

export default router;
