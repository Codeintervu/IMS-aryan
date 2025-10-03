import mongoose from "mongoose";

function buildModel(name, schemaDef, indexDefs = []) {
  const schema = new mongoose.Schema(schemaDef, { timestamps: true });
  indexDefs.forEach((idx) => schema.index(idx.fields, idx.options || {}));
  return mongoose.models[name] || mongoose.model(name, schema);
}

export const Admission = buildModel(
  "Admission",
  {
    // Institute's own student identifier (roll/enrollment). Not a Mongo ObjectId.
    studentId: { type: String, required: true },
    studentName: { type: String, required: true },
    admissionDate: { type: Date, required: true },
    course: { type: String, required: true },
    departments: [{ type: String }],
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  [
    { fields: { studentName: 1 } },
    { fields: { admissionDate: -1 } },
    // Ensure one active (pending/approved) admission per student+course
    {
      fields: { studentId: 1, course: 1 },
      options: {
        unique: true,
        partialFilterExpression: { status: { $in: ["pending", "approved"] } },
      },
    },
  ]
);

export const Faculty = buildModel(
  "Faculty",
  {
    name: { type: String, required: true },
    department: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
  },
  [
    { fields: { email: 1 }, options: { unique: true } },
    { fields: { department: 1 } },
  ]
);

export const Course = buildModel(
  "Course",
  {
    title: { type: String, required: true },
    code: { type: String, required: true },
    credits: { type: Number, default: 3 },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
  },
  [{ fields: { code: 1 }, options: { unique: true } }, { fields: { title: 1 } }]
);

export const Attendance = buildModel(
  "Attendance",
  {
    date: { type: Date, required: true },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["present", "absent", "late"],
      required: true,
    },
  },
  [
    { fields: { studentId: 1, date: -1 } },
    { fields: { studentId: 1, date: 1 }, options: { unique: true } },
  ]
);

export const Marksheet = buildModel(
  "Marksheet",
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    courseCode: { type: String, required: true },
    marks: { type: Number, required: true },
  },
  [{ fields: { studentId: 1, courseCode: 1 }, options: { unique: true } }]
);

export const Timetable = buildModel(
  "Timetable",
  {
    className: { type: String, required: true },
    day: { type: String, required: true },
    period: { type: String, required: true },
    subject: { type: String, required: true },
  },
  [{ fields: { className: 1, day: 1, period: 1 }, options: { unique: true } }]
);

export const Hostel = buildModel(
  "Hostel",
  {
    name: { type: String, required: true },
    capacity: { type: Number, required: true },
    occupied: { type: Number, default: 0 },
  },
  [{ fields: { name: 1 } }]
);

export const Notice = buildModel(
  "Notice",
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    publishedAt: { type: Date },
    published: { type: Boolean, default: false },
    audience: {
      type: String,
      enum: ["all", "students", "faculty"],
      default: "all",
    },
  },
  [{ fields: { publishedAt: -1 } }]
);

export const Book = buildModel(
  "Book",
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    isbn: { type: String },
    stock: { type: Number, default: 0 },
    borrowed: { type: Number, default: 0 },
  },
  [{ fields: { isbn: 1 }, options: { unique: true } }, { fields: { title: 1 } }]
);

export const Teacher = buildModel(
  "Teacher",
  {
    name: { type: String, required: true },
    subject: { type: String, required: true },
  },
  [{ fields: { subject: 1 } }]
);

export const CanteenItem = buildModel(
  "CanteenItem",
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
  },
  [{ fields: { name: 1 } }]
);

export const Report = buildModel(
  "Report",
  {
    title: { type: String, required: true },
    data: { type: Object, default: {} },
  },
  [{ fields: { title: 1 } }]
);

export const Event = buildModel(
  "Event",
  {
    name: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String },
    capacity: { type: Number, default: 0 },
    registrants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  [{ fields: { date: -1 } }]
);

export const Placement = buildModel(
  "Placement",
  {
    company: { type: String, required: true },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["applied", "interview", "offer", "joined"],
      default: "applied",
    },
  },
  [{ fields: { studentId: 1, company: 1 } }, { fields: { status: 1 } }]
);
