import { Teacher, Course } from "../model/AdminModels.js";

export async function assignTeacher(req, res) {
  const { teacherId, courseCode } = req.body || {};
  const teacher = await Teacher.findById(teacherId);
  if (!teacher) return res.status(404).json({ error: "Teacher not found" });
  const course = await Course.findOneAndUpdate(
    { code: courseCode },
    { $set: { teacherId: teacher._id } },
    { new: true }
  );
  if (!course) return res.status(404).json({ error: "Course not found" });
  return res.json(course);
}
