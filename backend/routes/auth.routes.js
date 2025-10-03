import express from "express";
import { register, login } from "../controller/auth.controller.js";
import { validateBody } from "../middlewares/validate.js";
import { registerSchema, loginSchema } from "../src/schemas.js";

const router = express.Router();

function signToken(user) {
  const secret = process.env.JWT_SECRET;
  const expiresIn = "7d";
  return jwt.sign({ id: user._id.toString(), role: user.role }, secret, {
    expiresIn,
  });
}

router.post("/register", validateBody(registerSchema), register);

router.post("/login", validateBody(loginSchema), login);

export default router;
