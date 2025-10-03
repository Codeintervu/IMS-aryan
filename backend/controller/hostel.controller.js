import { Hostel } from "../model/AdminModels.js";

export async function allocate(req, res) {
  const { count = 1 } = req.body || {};
  const hostel = await Hostel.findById(req.params.id);
  if (!hostel) return res.status(404).json({ error: "Not found" });
  if (hostel.occupied + count > hostel.capacity)
    return res.status(400).json({ error: "Capacity exceeded" });
  hostel.occupied += count;
  await hostel.save();
  return res.json(hostel);
}

export async function release(req, res) {
  const { count = 1 } = req.body || {};
  const hostel = await Hostel.findById(req.params.id);
  if (!hostel) return res.status(404).json({ error: "Not found" });
  hostel.occupied = Math.max(0, hostel.occupied - count);
  await hostel.save();
  return res.json(hostel);
}
