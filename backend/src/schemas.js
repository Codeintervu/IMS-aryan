import { z } from "zod";

const emptyToUndefined = (schema) =>
  z.preprocess(
    (val) => (typeof val === "string" && val.trim() === "" ? undefined : val),
    schema
  );

export const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  role: z.enum(["student", "admin"]).optional(),
  profile: z
    .object({
      rollNumber: z.string().max(50).optional(),
      department: z.string().max(100).optional(),
      semester: z.string().max(10).optional(),
    })
    .optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(100),
});

export const updateStudentProfileSchema = z.object({
  profile: z.object({
    rollNumber: z.string().max(50).optional(),
    department: z.string().max(100).optional(),
    semester: z.string().regex(/^\d+$/).optional(),
  }),
});

export const listQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).optional(),
  limit: z.string().regex(/^\d+$/).optional(),
  sort: z.string().optional(),
  q: z.string().optional(),
});

// Admissions
export const createAdmissionSchema = z.object({
  studentId: emptyToUndefined(z.string()).optional(),
  studentName: z.string().min(2).max(100),
  admissionDate: emptyToUndefined(z.string()).optional(),
  course: z.string().min(1).max(100),
  departments: z.array(z.string()).optional(),
});

export const updateAdmissionStatusSchema = z.object({
  status: z.enum(["approved", "rejected"]),
});

export const admissionFilterSchema = z.object({
  status: z.enum(["pending", "approved", "rejected"]).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  q: z.string().optional(),
  dept: z.string().optional(),
  page: z.string().regex(/^\d+$/).optional(),
  limit: z.string().regex(/^\d+$/).optional(),
  sort: z.string().optional(),
});

// Attendance
export const attendanceBulkSchema = z.object({
  date: z.string().min(1),
  entries: z.array(
    z.object({
      studentId: z.string().min(1),
      status: z.enum(["present", "absent", "late"]),
    })
  ),
});

// Timetable
export const upsertSlotSchema = z.object({
  className: z.string().min(1),
  day: z.string().min(1),
  period: z.string().min(1),
  subject: z.string().min(1),
});

// Hostel
export const hostelAdjustSchema = z.object({ count: z.number().int().min(1) });

// Library
export const createBookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  isbn: z.string().min(1),
  stock: z.number().int().min(0).optional(),
});
export const isbnSchema = z.object({ isbn: z.string().min(1) });

// Teachers
export const assignTeacherSchema = z.object({
  teacherId: z.string().length(24),
  courseCode: z.string().min(1),
});

// Canteen
export const canteenCreateItemSchema = z.object({
  name: z.string().min(1),
  price: z.number().min(0),
  stock: z.number().int().min(0).optional(),
});
export const canteenOrderSchema = z.object({
  itemId: z.string().length(24),
  quantity: z.number().int().min(1).optional(),
});

// Events
export const createEventSchema = z.object({
  name: z.string().min(1),
  date: z.string().min(1),
  location: z.string().min(1).optional(),
  capacity: z.number().int().min(0).optional(),
});
export const eventRegisterSchema = z.object({
  studentId: z.string().length(24),
});

// Placements
export const createPlacementSchema = z.object({
  company: z.string().min(1),
  studentId: z.string().length(24),
  status: z.enum(["applied", "interview", "offer", "joined"]).optional(),
});
export const updatePlacementStatusSchema = z.object({
  status: z.enum(["applied", "interview", "offer", "joined"]),
});
