import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../model/User.js";

function signToken(user) {
  const secret = process.env.JWT_SECRET;
  const expiresIn = "7d";
  if (!secret) {
    const err = new Error("JWT secret not configured");
    // @ts-ignore attach status for error handler
    err.status = 500;
    throw err;
  }
  return jwt.sign({ id: user._id.toString(), role: user.role }, secret, {
    expiresIn,
  });
}

export async function register(req, res) {
  try {
    const { name, email, password, role, profile } = req.body;
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(409).json({ error: "Email already in use" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      passwordHash,
      role: role || "student",
      profile,
    });
    const token = signToken(user);
    return res.status(201).json({ token, user: user.toSafeObject() });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    const token = signToken(user);
    return res.json({ token, user: user.toSafeObject() });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
