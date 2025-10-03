import { User } from "../model/User.js";

export async function getMe(req, res) {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.role !== "student")
      return res.status(404).json({ error: "Student not found" });
    return res.json({ user: user.toSafeObject() });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateMe(req, res) {
  try {
    const body = req.body || {};
    const input = body.profile || {};
    const allowedKeys = ["rollNumber", "department", "semester"];
    const updates = Object.fromEntries(
      Object.entries(input).filter(([k]) => allowedKeys.includes(k))
    );
    if (updates.semester && !/^\d+$/.test(String(updates.semester))) {
      return res.status(400).json({ error: "semester must be a number" });
    }
    const user = await User.findById(req.user.id);
    if (!user || user.role !== "student")
      return res.status(404).json({ error: "Student not found" });
    user.profile = { ...(user.profile || {}), ...updates };
    await user.save();
    return res.json({ user: user.toSafeObject() });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
