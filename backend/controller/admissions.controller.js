import { Admission } from "../model/AdminModels.js";

export async function createAdmission(req, res) {
  try {
    const { studentId, studentName, admissionDate, course, departments } =
      req.body;
    let generatedId = studentId;
    if (!generatedId) {
      const year = new Date().getFullYear();
      const prefix =
        (course || "GEN")
          .toString()
          .toUpperCase()
          .replace(/[^A-Z]/g, "")
          .slice(0, 6) || "GEN";
      const seq = Math.floor(Math.random() * 1e6)
        .toString()
        .padStart(6, "0");
      generatedId = `${prefix}-${year}-${seq}`;
    }
    const doc = await Admission.create({
      studentId: generatedId,
      studentName,
      admissionDate: admissionDate ? new Date(admissionDate) : new Date(),
      course,
      departments,
      status: "pending",
    });
    return res.status(201).json(doc);
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ error: "Duplicate active admission for student+course" });
    }
    return res.status(400).json({ error: err.message });
  }
}

export async function updateAdmissionStatus(req, res) {
  try {
    const { status } = req.body;
    const admission = await Admission.findById(req.params.id);
    if (!admission) return res.status(404).json({ error: "Not found" });
    if (admission.status !== "pending") {
      return res
        .status(400)
        .json({ error: "Only pending admissions can change status" });
    }
    admission.status = status;
    await admission.save();
    return res.json(admission);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

export async function listAdmissions(req, res) {
  try {
    const { status, startDate, endDate } = req.query;
    const page = Math.max(parseInt(req.query.page || "1", 10), 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit || "20", 10), 1),
      100
    );
    const skip = (page - 1) * limit;
    const sort = req.query.sort || "-admissionDate";

    const query = {};
    if (status) query.status = status;
    if (startDate || endDate) {
      query.admissionDate = {};
      if (startDate) query.admissionDate.$gte = new Date(startDate);
      if (endDate) query.admissionDate.$lte = new Date(endDate);
    }
    const q = req.query.q?.trim();
    if (q) {
      query.$or = [
        { studentName: { $regex: q, $options: "i" } },
        { studentId: { $regex: q, $options: "i" } },
      ];
    }
    const dept = req.query.dept?.trim();
    if (dept) query.departments = dept;

    const [items, total] = await Promise.all([
      Admission.find(query).sort(sort).skip(skip).limit(limit).exec(),
      Admission.countDocuments(query),
    ]);
    return res.json({
      items,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function admissionsSummary(req, res) {
  try {
    const agg = await Admission.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const summary = agg.reduce(
      (acc, cur) => ({ ...acc, [cur._id]: cur.count }),
      {}
    );
    return res.json(summary);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
