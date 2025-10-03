import { Placement } from "../model/AdminModels.js";

export async function createPlacement(req, res) {
  const { company, studentId, status = "applied" } = req.body || {};
  const doc = await Placement.create({ company, studentId, status });
  return res.status(201).json(doc);
}

export async function updatePlacementStatus(req, res) {
  const { status } = req.body || {};
  const allowed = ["applied", "interview", "offer", "joined"];
  if (!allowed.includes(status))
    return res.status(400).json({ error: "Invalid status" });
  const doc = await Placement.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!doc) return res.status(404).json({ error: "Not found" });
  return res.json(doc);
}
