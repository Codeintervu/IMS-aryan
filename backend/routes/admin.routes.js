import express from "express";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { createCrudRouter } from "./crudFactory.js";
import {
  Admission,
  Faculty,
  Course,
  Attendance,
  Marksheet,
  Timetable,
  Hostel,
  Notice,
  Book,
  Teacher,
  CanteenItem,
  Report,
  Event,
  Placement,
} from "../model/AdminModels.js";
import admissionsRouter from "./admin.admissions.routes.js";
import attendanceRouter from "./admin.attendance.routes.js";
import marksheetRouter from "./admin.marksheet.routes.js";
import timetableRouter from "./admin.timetable.routes.js";
import hostelRouter from "./admin.hostel.routes.js";
import noticeRouter from "./admin.notice.routes.js";
import libraryRouter from "./admin.library.routes.js";
import teachersRouter from "./admin.teachers.routes.js";
import canteenRouter from "./admin.canteen.routes.js";
import reportsRouter from "./admin.reports.routes.js";
import eventsRouter from "./admin.events.routes.js";
import placementsRouter from "./admin.placements.routes.js";

const router = express.Router();

router.use(authenticate, requireRole("admin"));

// Admissions uses business-rules router
router.use("/admissions", admissionsRouter);
router.use("/faculty", createCrudRouter(Faculty));
router.use("/courses", createCrudRouter(Course));
router.use("/attendance", attendanceRouter);
router.use("/marksheets", marksheetRouter);
router.use("/timetables", timetableRouter);
router.use("/hostels", hostelRouter);
router.use("/notices", noticeRouter);
router.use("/library", libraryRouter);
router.use("/teachers", teachersRouter);
router.use("/canteen", canteenRouter);
router.use("/reports", reportsRouter);
router.use("/events", eventsRouter);
router.use("/placements", placementsRouter);

export default router;
