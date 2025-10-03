import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import {
  createBook,
  borrowBook,
  returnBook,
} from "../controller/library.controller.js";
import { validateBody } from "../middlewares/validate.js";
import { createBookSchema, isbnSchema } from "../src/schemas.js";

const router = express.Router();
router.use(authenticate, requireRole("admin"));

router.post("/books", validateBody(createBookSchema), createBook);

router.post("/borrow", validateBody(isbnSchema), borrowBook);

router.post("/return", validateBody(isbnSchema), returnBook);

export default router;
