import { Event } from "../model/AdminModels.js";

export async function createEvent(req, res) {
  const { name, date, location, capacity = 0 } = req.body || {};
  const doc = await Event.create({
    name,
    date,
    location,
    capacity,
    registrants: [],
  });
  return res.status(201).json(doc);
}

export async function registerForEvent(req, res) {
  const { studentId } = req.body || {};
  const ev = await Event.findById(req.params.id);
  if (!ev) return res.status(404).json({ error: "Not found" });
  if (ev.registrants.includes(studentId))
    return res.status(400).json({ error: "Already registered" });
  if (ev.capacity && ev.registrants.length >= ev.capacity)
    return res.status(400).json({ error: "Capacity full" });
  ev.registrants.push(studentId);
  await ev.save();
  return res.json(ev);
}

export async function unregisterForEvent(req, res) {
  const { studentId } = req.body || {};
  const ev = await Event.findById(req.params.id);
  if (!ev) return res.status(404).json({ error: "Not found" });
  ev.registrants = ev.registrants.filter((id) => id.toString() !== studentId);
  await ev.save();
  return res.json(ev);
}
