import {
  ClassroomType,
  TimetableEntryType,
  SubstitutionStatus,
  TimetableEntryStatus,
} from "../types/timetable";
import type {
  FacultyAvailability,
  Classroom,
  SubjectConstraint,
  TimetableEntry,
  Substitution,
  WorkingHours,
} from "../types/timetable";

export const mockWorkingHours: WorkingHours = {
  startTime: "09:00",
  endTime: "17:00",
  breakStart: "12:00",
  breakEnd: "13:00",
  workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
};

export const mockFacultyAvailability: FacultyAvailability[] = [
  {
    facultyId: "1",
    facultyName: "Dr. John Smith",
    availableSlots: [
      { day: "Monday", startTime: "09:00", endTime: "17:00" },
      { day: "Tuesday", startTime: "09:00", endTime: "17:00" },
      { day: "Wednesday", startTime: "09:00", endTime: "17:00" },
      { day: "Thursday", startTime: "09:00", endTime: "17:00" },
      { day: "Friday", startTime: "09:00", endTime: "17:00" },
    ],
    unavailableSlots: [
      {
        day: "Monday",
        startTime: "14:00",
        endTime: "15:00",
        reason: "Research Meeting",
      },
    ],
  },
  {
    facultyId: "2",
    facultyName: "Prof. Jane Doe",
    availableSlots: [
      { day: "Monday", startTime: "10:00", endTime: "16:00" },
      { day: "Tuesday", startTime: "09:00", endTime: "17:00" },
      { day: "Wednesday", startTime: "10:00", endTime: "16:00" },
      { day: "Thursday", startTime: "09:00", endTime: "17:00" },
      { day: "Friday", startTime: "10:00", endTime: "16:00" },
    ],
    unavailableSlots: [],
  },
  {
    facultyId: "3",
    facultyName: "Dr. Mike Johnson",
    availableSlots: [
      { day: "Monday", startTime: "09:00", endTime: "17:00" },
      { day: "Tuesday", startTime: "09:00", endTime: "17:00" },
      { day: "Wednesday", startTime: "09:00", endTime: "17:00" },
      { day: "Thursday", startTime: "09:00", endTime: "17:00" },
      { day: "Friday", startTime: "09:00", endTime: "17:00" },
    ],
    unavailableSlots: [],
  },
];

export const mockClassrooms: Classroom[] = [
  {
    _id: "1",
    name: "Lecture Hall A",
    type: ClassroomType.LECTURE_HALL,
    capacity: 100,
    location: "Building 1, Floor 2",
    equipment: ["Projector", "Whiteboard", "Sound System"],
    isAvailable: true,
  },
  {
    _id: "2",
    name: "Computer Lab 1",
    type: ClassroomType.COMPUTER_LAB,
    capacity: 30,
    location: "Building 2, Floor 1",
    equipment: ["30 Computers", "Projector", "Network"],
    isAvailable: true,
  },
  {
    _id: "3",
    name: "Chemistry Lab",
    type: ClassroomType.CHEMISTRY_LAB,
    capacity: 25,
    location: "Building 3, Floor 1",
    equipment: ["Lab Equipment", "Safety Gear", "Ventilation"],
    isAvailable: true,
  },
  {
    _id: "4",
    name: "Physics Lab",
    type: ClassroomType.PHYSICS_LAB,
    capacity: 20,
    location: "Building 3, Floor 2",
    equipment: ["Physics Equipment", "Safety Gear", "Ventilation"],
    isAvailable: true,
  },
];

export const mockSubjectConstraints: SubjectConstraint[] = [
  {
    subjectId: "1",
    subjectName: "Data Structures",
    lectureHours: 3,
    labHours: 2,
    preferredDays: ["Monday", "Wednesday", "Friday"],
    preferredTimeSlots: ["09:00-10:00", "10:00-11:00", "11:00-12:00"],
  },
  {
    subjectId: "2",
    subjectName: "Database Management",
    lectureHours: 3,
    labHours: 1,
    preferredDays: ["Tuesday", "Thursday"],
    preferredTimeSlots: ["14:00-15:00", "15:00-16:00", "16:00-17:00"],
  },
  {
    subjectId: "3",
    subjectName: "Computer Networks",
    lectureHours: 2,
    labHours: 2,
    preferredDays: ["Monday", "Wednesday"],
    preferredTimeSlots: ["10:00-11:00", "11:00-12:00"],
  },
];

export const mockTimetableEntries: TimetableEntry[] = [
  {
    _id: "1",
    day: "Monday",
    timeSlot: "09:00-10:00",
    subject: "Data Structures",
    subjectCode: "CS201",
    faculty: "Dr. John Smith",
    facultyId: "1",
    classroom: "Lecture Hall A",
    classroomId: "1",
    batch: "BTech CSE 2024",
    section: "Section A",
    type: TimetableEntryType.LECTURE,
    isSubstituted: false,
    status: TimetableEntryStatus.ACTIVE,
  },
  {
    _id: "2",
    day: "Monday",
    timeSlot: "10:00-11:00",
    subject: "Data Structures Lab",
    subjectCode: "CS201L",
    faculty: "Dr. John Smith",
    facultyId: "1",
    classroom: "Computer Lab 1",
    classroomId: "2",
    batch: "BTech CSE 2024",
    section: "Section A",
    type: TimetableEntryType.LAB,
    isSubstituted: false,
    status: TimetableEntryStatus.ACTIVE,
  },
  {
    _id: "3",
    day: "Tuesday",
    timeSlot: "14:00-15:00",
    subject: "Database Management",
    subjectCode: "CS301",
    faculty: "Prof. Jane Doe",
    facultyId: "2",
    classroom: "Lecture Hall A",
    classroomId: "1",
    batch: "BTech CSE 2024",
    section: "Section B",
    type: TimetableEntryType.LECTURE,
    isSubstituted: true,
    substituteFaculty: "Dr. Mike Johnson",
    substituteFacultyId: "3",
    status: TimetableEntryStatus.SUBSTITUTED,
  },
  {
    _id: "4",
    day: "Wednesday",
    timeSlot: "10:00-11:00",
    subject: "Computer Networks",
    subjectCode: "CS401",
    faculty: "Dr. Mike Johnson",
    facultyId: "3",
    classroom: "Lecture Hall A",
    classroomId: "1",
    batch: "BTech CSE 2024",
    section: "Section A",
    type: TimetableEntryType.LECTURE,
    isSubstituted: false,
    status: TimetableEntryStatus.ACTIVE,
  },
];

export const mockSubstitutions: Substitution[] = [
  {
    _id: "1",
    originalFaculty: "Dr. John Smith",
    substituteFaculty: "Dr. Mike Johnson",
    date: "2024-02-15",
    timeSlot: "09:00-10:00",
    subject: "Data Structures",
    reason: "Medical Leave",
    status: SubstitutionStatus.APPROVED,
  },
  {
    _id: "2",
    originalFaculty: "Prof. Jane Doe",
    substituteFaculty: "Dr. Sarah Wilson",
    date: "2024-02-16",
    timeSlot: "14:00-15:00",
    subject: "Database Management",
    reason: "Conference Attendance",
    status: SubstitutionStatus.PENDING,
  },
];

export const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const timeSlots = [
  "09:00-10:00",
  "10:00-11:00",
  "11:00-12:00",
  "12:00-13:00",
  "13:00-14:00",
  "14:00-15:00",
  "15:00-16:00",
  "16:00-17:00",
];
