// Enums for better type safety
export enum ClassroomType {
  LECTURE_HALL = "Lecture Hall",
  COMPUTER_LAB = "Computer Lab",
  CHEMISTRY_LAB = "Chemistry Lab",
  PHYSICS_LAB = "Physics Lab",
  LIBRARY = "Library",
}

export enum TimetableEntryType {
  LECTURE = "Lecture",
  LAB = "Lab",
  TUTORIAL = "Tutorial",
}

export enum SubstitutionStatus {
  PENDING = "Pending",
  APPROVED = "Approved",
  REJECTED = "Rejected",
}

export enum TimetableEntryStatus {
  ACTIVE = "Active",
  CANCELLED = "Cancelled",
  SUBSTITUTED = "Substituted",
}

// Core interfaces
export interface TimeSlot {
  day: string;
  startTime: string;
  endTime: string;
  reason?: string;
}

export interface WorkingHours {
  startTime: string;
  endTime: string;
  breakStart: string;
  breakEnd: string;
  workingDays: string[];
}

export interface FacultyAvailability {
  facultyId: string;
  facultyName: string;
  availableSlots: TimeSlot[];
  unavailableSlots: TimeSlot[];
}

export interface Classroom {
  _id: string;
  name: string;
  type: ClassroomType;
  capacity: number;
  location: string;
  equipment: string[];
  isAvailable: boolean;
}

export interface SubjectConstraint {
  subjectId: string;
  subjectName: string;
  lectureHours: number;
  labHours: number;
  preferredDays: string[];
  preferredTimeSlots: string[];
}

// Timetable entry interface
export interface TimetableEntry {
  _id: string;
  day: string;
  timeSlot: string;
  subject: string;
  subjectCode: string;
  faculty: string;
  facultyId: string;
  classroom: string;
  classroomId: string;
  batch: string;
  section: string;
  type: TimetableEntryType;
  isSubstituted: boolean;
  substituteFaculty?: string;
  substituteFacultyId?: string;
  status: TimetableEntryStatus;
}

export interface Substitution {
  _id: string;
  originalFaculty: string;
  substituteFaculty: string;
  date: string;
  timeSlot: string;
  subject: string;
  reason: string;
  status: SubstitutionStatus;
}

export interface TimetableFilters {
  search: string;
  day: string;
  faculty: string;
  classroom: string;
}

export interface TimetableState {
  activeTab: "setup" | "generator" | "timetable" | "substitutions" | "views";
  filters: TimetableFilters;
  viewMode: "grid" | "list";
  showForm: boolean;
  editingId: string | null;
  loading: boolean;
  error: string | null;
}

export interface TimetableFormData {
  day: string;
  timeSlot: string;
  subject: string;
  subjectCode: string;
  facultyId: string;
  classroomId: string;
  batch: string;
  section: string;
  type: TimetableEntryType;
}
