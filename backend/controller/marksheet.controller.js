import { Marksheet } from "../model/AdminModels.js";

export async function upsertMarksheet(req, res) {
  try {
    const { studentId, courseCode, marks } = req.body;
    if (!studentId || !courseCode || typeof marks !== "number") {
      return res
        .status(400)
        .json({ error: "studentId, courseCode, marks required" });
    }
    const doc = await Marksheet.findOneAndUpdate(
      { studentId, courseCode },
      { $set: { marks } },
      { upsert: true, new: true, runValidators: true }
    );
    return res.status(201).json(doc);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

export async function getGrade(req, res) {
  const doc = await Marksheet.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: "Not found" });
  const grade =
    doc.marks >= 90
      ? "A"
      : doc.marks >= 75
      ? "B"
      : doc.marks >= 60
      ? "C"
      : doc.marks >= 40
      ? "D"
      : "F";
  return res.json({ marks: doc.marks, grade });
}
