import { Admission, Attendance, Marksheet } from "../model/AdminModels.js";

export async function overview(req, res) {
  const [admissions, attendanceToday, passRate] = await Promise.all([
    Admission.countDocuments({}),
    Attendance.countDocuments({ date: new Date(new Date().toDateString()) }),
    Marksheet.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          passed: { $sum: { $cond: [{ $gte: ["$marks", 40] }, 1, 0] } },
        },
      },
    ]),
  ]);
  const pr = passRate[0]
    ? passRate[0].passed / Math.max(1, passRate[0].total)
    : 0;
  return res.json({ admissions, attendanceToday, passRate: pr });
}
