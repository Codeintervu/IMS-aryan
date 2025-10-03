import { Timetable } from "../model/AdminModels.js";

export async function upsertSlot(req, res) {
  try {
    const { className, day, period, subject } = req.body;
    if (!className || !day || !period || !subject)
      return res.status(400).json({ error: "All fields required" });
    const doc = await Timetable.findOneAndUpdate(
      { className, day, period },
      { $set: { subject } },
      { upsert: true, new: true, runValidators: true }
    );
    return res.status(201).json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

export async function listSlots(req, res) {
  const { className, day } = req.query;
  const query = {};
  if (className) query.className = className;
  if (day) query.day = day;
  const items = await Timetable.find(query).sort({ day: 1, period: 1 });
  return res.json(items);
}
