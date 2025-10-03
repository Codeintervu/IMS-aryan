import { Attendance } from "../model/AdminModels.js";

export async function bulkMark(req, res) {
  try {
    const { date, entries } = req.body;
    if (!date || !Array.isArray(entries))
      return res.status(400).json({ error: "date and entries required" });
    const docs = await Promise.all(
      entries.map(async (e) => {
        return Attendance.findOneAndUpdate(
          { studentId: e.studentId, date: new Date(date) },
          {
            $set: {
              status: e.status,
              date: new Date(date),
              studentId: e.studentId,
            },
          },
          { upsert: true, new: true, runValidators: true }
        );
      })
    );
    return res.json({ updated: docs.length });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

export async function summary(req, res) {
  try {
    const date = req.query.date;
    if (!date) return res.status(400).json({ error: "date required" });
    const agg = await Attendance.aggregate([
      { $match: { date: new Date(date) } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const result = agg.reduce(
      (acc, cur) => ({ ...acc, [cur._id]: cur.count }),
      {}
    );
    return res.json(result);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}
