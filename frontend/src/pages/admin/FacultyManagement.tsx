import React, { useState } from "react";
import {
  Users,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  CheckCircle,
  TrendingUp,
  BarChart3,
  MessageSquare,
  Search,
  Download,
  Edit,
  Eye,
  MoreVertical,
  GraduationCap,
  Plus,
  Send,
  UserCheck,
} from "lucide-react";

interface FacultyMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  employeeId: string;
  joiningDate: string;
  qualification: string;
  specialization: string;
  experience: number;
  status: "active" | "inactive" | "on-leave" | "terminated";
  profileImage?: string;
  bio?: string;
  lastActive: string;
  totalClasses: number;
  completedClasses: number;
  attendancePercentage: number;
  averageRating: number;
  totalStudents: number;
  upcomingDeadlines: number;
}

interface FacultyAttendance {
  id: string;
  facultyId: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  totalHours: number;
  status: "present" | "absent" | "late" | "half-day";
  remarks?: string;
}

interface FacultySchedule {
  id: string;
  facultyId: string;
  day: string;
  timeSlot: string;
  subject: string;
  subjectCode: string;
  batch: string;
  section: string;
  classroom: string;
  type: "lecture" | "lab" | "tutorial";
  status: "scheduled" | "completed" | "cancelled";
}

interface FacultyPerformance {
  facultyId: string;
  totalClasses: number;
  completedClasses: number;
  attendancePercentage: number;
  averageRating: number;
  totalStudents: number;
  upcomingDeadlines: number;
  monthlyTarget: number;
  currentProgress: number;
}

interface Communication {
  id: string;
  type: "individual" | "broadcast" | "department";
  recipientIds: string[];
  subject: string;
  content: string;
  sentAt: string;
  readBy: string[];
  priority: "low" | "medium" | "high";
  status: "sent" | "delivered" | "read";
}

const FacultyManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "faculty"
    | "attendance"
    | "schedule"
    | "communication"
    | "performance"
  >("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const [facultyMembers] = useState<FacultyMember[]>([
    {
      id: "faculty_001",
      name: "Dr. Sarah Johnson",
      email: "sarah.johnson@institute.edu",
      phone: "+91 98765 43210",
      department: "Computer Science & Engineering",
      designation: "Associate Professor",
      employeeId: "EMP001",
      joiningDate: "2020-08-15",
      qualification: "Ph.D. in Computer Science",
      specialization: "Data Structures, Algorithms",
      experience: 8,
      status: "active",
      lastActive: "2024-01-15T10:30:00Z",
      totalClasses: 120,
      completedClasses: 115,
      attendancePercentage: 95.8,
      averageRating: 4.6,
      totalStudents: 180,
      upcomingDeadlines: 3,
    },
    {
      id: "faculty_002",
      name: "Prof. Michael Chen",
      email: "michael.chen@institute.edu",
      phone: "+91 98765 43211",
      department: "Computer Science & Engineering",
      designation: "Professor",
      employeeId: "EMP002",
      joiningDate: "2018-06-01",
      qualification: "Ph.D. in Machine Learning",
      specialization: "AI, Machine Learning, Deep Learning",
      experience: 12,
      status: "active",
      lastActive: "2024-01-15T09:15:00Z",
      totalClasses: 150,
      completedClasses: 148,
      attendancePercentage: 98.7,
      averageRating: 4.8,
      totalStudents: 220,
      upcomingDeadlines: 2,
    },
    {
      id: "faculty_003",
      name: "Dr. Emily Davis",
      email: "emily.davis@institute.edu",
      phone: "+91 98765 43212",
      department: "Information Technology",
      designation: "Assistant Professor",
      employeeId: "EMP003",
      joiningDate: "2021-01-10",
      qualification: "Ph.D. in Database Systems",
      specialization: "Database Systems, Data Mining",
      experience: 5,
      status: "on-leave",
      lastActive: "2024-01-10T16:00:00Z",
      totalClasses: 80,
      completedClasses: 75,
      attendancePercentage: 93.8,
      averageRating: 4.4,
      totalStudents: 120,
      upcomingDeadlines: 1,
    },
    {
      id: "faculty_004",
      name: "Dr. Robert Wilson",
      email: "robert.wilson@institute.edu",
      phone: "+91 98765 43213",
      department: "Computer Science & Engineering",
      designation: "Associate Professor",
      employeeId: "EMP004",
      joiningDate: "2019-03-15",
      qualification: "Ph.D. in Software Engineering",
      specialization: "Software Engineering, Web Development",
      experience: 7,
      status: "active",
      lastActive: "2024-01-15T11:00:00Z",
      totalClasses: 100,
      completedClasses: 98,
      attendancePercentage: 98.0,
      averageRating: 4.5,
      totalStudents: 160,
      upcomingDeadlines: 4,
    },
    {
      id: "faculty_005",
      name: "Dr. Lisa Anderson",
      email: "lisa.anderson@institute.edu",
      phone: "+91 98765 43214",
      department: "Information Technology",
      designation: "Assistant Professor",
      employeeId: "EMP005",
      joiningDate: "2022-07-01",
      qualification: "Ph.D. in Cybersecurity",
      specialization: "Cybersecurity, Network Security",
      experience: 3,
      status: "active",
      lastActive: "2024-01-15T08:45:00Z",
      totalClasses: 60,
      completedClasses: 58,
      attendancePercentage: 96.7,
      averageRating: 4.3,
      totalStudents: 90,
      upcomingDeadlines: 2,
    },
  ]);

  const [facultyAttendance] = useState<FacultyAttendance[]>([
    {
      id: "1",
      facultyId: "faculty_001",
      date: "2024-01-15",
      checkIn: "09:00",
      checkOut: "17:30",
      totalHours: 8.5,
      status: "present",
    },
    {
      id: "2",
      facultyId: "faculty_002",
      date: "2024-01-15",
      checkIn: "09:15",
      checkOut: "17:00",
      totalHours: 7.75,
      status: "late",
      remarks: "Traffic delay",
    },
    {
      id: "3",
      facultyId: "faculty_003",
      date: "2024-01-15",
      checkIn: "09:00",
      checkOut: "13:00",
      totalHours: 4,
      status: "half-day",
      remarks: "Medical appointment",
    },
    {
      id: "4",
      facultyId: "faculty_004",
      date: "2024-01-15",
      checkIn: "09:00",
      checkOut: "17:30",
      totalHours: 8.5,
      status: "present",
    },
    {
      id: "5",
      facultyId: "faculty_005",
      date: "2024-01-15",
      checkIn: "09:00",
      checkOut: "17:30",
      totalHours: 8.5,
      status: "present",
    },
  ]);

  const [facultySchedules] = useState<FacultySchedule[]>([
    {
      id: "1",
      facultyId: "faculty_001",
      day: "Monday",
      timeSlot: "09:00-10:00",
      subject: "Data Structures",
      subjectCode: "CS201",
      batch: "BTech CSE 2024",
      section: "Section A",
      classroom: "CS-101",
      type: "lecture",
      status: "scheduled",
    },
    {
      id: "2",
      facultyId: "faculty_002",
      day: "Monday",
      timeSlot: "10:00-11:00",
      subject: "Machine Learning",
      subjectCode: "CS401",
      batch: "BTech CSE 2024",
      section: "Section B",
      classroom: "CS-102",
      type: "lecture",
      status: "scheduled",
    },
    {
      id: "3",
      facultyId: "faculty_003",
      day: "Tuesday",
      timeSlot: "09:00-10:00",
      subject: "Database Systems",
      subjectCode: "IT301",
      batch: "BTech IT 2024",
      section: "Section A",
      classroom: "IT-101",
      type: "lecture",
      status: "scheduled",
    },
  ]);

  const [communications] = useState<Communication[]>([
    {
      id: "1",
      type: "broadcast",
      recipientIds: [
        "faculty_001",
        "faculty_002",
        "faculty_004",
        "faculty_005",
      ],
      subject: "Faculty Meeting - Department Review",
      content:
        "Monthly faculty meeting scheduled for January 20, 2024 at 3:00 PM in the conference room. Attendance is mandatory.",
      sentAt: "2024-01-15T10:00:00Z",
      readBy: ["faculty_001", "faculty_002"],
      priority: "high",
      status: "delivered",
    },
    {
      id: "2",
      type: "department",
      recipientIds: ["faculty_001", "faculty_002", "faculty_004"],
      subject: "CSE Department - Research Grant Opportunities",
      content:
        "Several research grant opportunities are available for CSE faculty members. Please check the attached document for details.",
      sentAt: "2024-01-14T14:00:00Z",
      readBy: ["faculty_001", "faculty_004"],
      priority: "medium",
      status: "delivered",
    },
    {
      id: "3",
      type: "individual",
      recipientIds: ["faculty_003"],
      subject: "Leave Application Approved",
      content:
        "Your leave application for January 10-15, 2024 has been approved. Please ensure all pending work is completed before your departure.",
      sentAt: "2024-01-09T16:00:00Z",
      readBy: ["faculty_003"],
      priority: "low",
      status: "read",
    },
  ]);

  const [performanceStats] = useState<FacultyPerformance[]>([
    {
      facultyId: "faculty_001",
      totalClasses: 120,
      completedClasses: 115,
      attendancePercentage: 95.8,
      averageRating: 4.6,
      totalStudents: 180,
      upcomingDeadlines: 3,
      monthlyTarget: 100,
      currentProgress: 85,
    },
    {
      facultyId: "faculty_002",
      totalClasses: 150,
      completedClasses: 148,
      attendancePercentage: 98.7,
      averageRating: 4.8,
      totalStudents: 220,
      upcomingDeadlines: 2,
      monthlyTarget: 120,
      currentProgress: 95,
    },
    {
      facultyId: "faculty_003",
      totalClasses: 80,
      completedClasses: 75,
      attendancePercentage: 93.8,
      averageRating: 4.4,
      totalStudents: 120,
      upcomingDeadlines: 1,
      monthlyTarget: 80,
      currentProgress: 70,
    },
  ]);

  const filteredFaculty = facultyMembers.filter((faculty) => {
    const matchesSearch =
      faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faculty.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment =
      filterDepartment === "all" || faculty.department === filterDepartment;
    const matchesStatus =
      filterStatus === "all" || faculty.status === filterStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "text-green-600 bg-green-100";
      case "inactive":
        return "text-gray-600 bg-gray-100";
      case "on-leave":
        return "text-yellow-600 bg-yellow-100";
      case "terminated":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getAttendanceStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "text-green-600 bg-green-100";
      case "late":
        return "text-yellow-600 bg-yellow-100";
      case "half-day":
        return "text-blue-600 bg-blue-100";
      case "absent":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "low":
        return "text-blue-600 bg-blue-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getCommunicationStatusColor = (status: string) => {
    switch (status) {
      case "read":
        return "text-green-600 bg-green-100";
      case "delivered":
        return "text-blue-600 bg-blue-100";
      case "sent":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getFacultyById = (id: string) => {
    return facultyMembers.find((f) => f.id === id);
  };

  const totalFaculty = facultyMembers.length;
  const activeFaculty = facultyMembers.filter(
    (f) => f.status === "active"
  ).length;
  const onLeaveFaculty = facultyMembers.filter(
    (f) => f.status === "on-leave"
  ).length;
  const averageAttendance =
    facultyMembers.reduce((sum, f) => sum + f.attendancePercentage, 0) /
    facultyMembers.length;
  const totalStudents = facultyMembers.reduce(
    (sum, f) => sum + f.totalStudents,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Faculty Management</h1>
          <p className="text-gray-600">
            Monitor, manage, and communicate with all faculty members
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700">
            <Plus className="w-4 h-4" />
            Add Faculty
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <Send className="w-4 h-4" />
            Send Message
          </button>
          <button className="bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-700">
            <Download className="w-4 h-4" />
            Export Data
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Faculty
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {totalFaculty}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Active Faculty
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {activeFaculty}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <UserCheck className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">On Leave</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {onLeaveFaculty}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
          <div className="bg-white border rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Students
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {totalStudents}
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <GraduationCap className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "overview"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab("faculty")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "faculty"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Users className="w-4 h-4" />
              Faculty
            </button>
            <button
              onClick={() => setActiveTab("attendance")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "attendance"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <CheckCircle className="w-4 h-4" />
              Attendance
            </button>
            <button
              onClick={() => setActiveTab("schedule")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "schedule"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Calendar className="w-4 h-4" />
              Schedule
            </button>
            <button
              onClick={() => setActiveTab("communication")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "communication"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Communication
            </button>
            <button
              onClick={() => setActiveTab("performance")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "performance"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Performance
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Faculty Status Distribution
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Active</span>
                      <span className="text-sm font-medium">
                        {activeFaculty}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">On Leave</span>
                      <span className="text-sm font-medium">
                        {onLeaveFaculty}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Inactive</span>
                      <span className="text-sm font-medium">0</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Average Performance
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Average Attendance
                      </span>
                      <span className="text-sm font-medium">
                        {averageAttendance.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Total Classes
                      </span>
                      <span className="text-sm font-medium">
                        {facultyMembers.reduce(
                          (sum, f) => sum + f.totalClasses,
                          0
                        )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Completed Classes
                      </span>
                      <span className="text-sm font-medium">
                        {facultyMembers.reduce(
                          (sum, f) => sum + f.completedClasses,
                          0
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "faculty" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Faculty Members</h3>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search faculty..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <select
                    value={filterDepartment}
                    onChange={(e) => setFilterDepartment(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Departments</option>
                    <option value="Computer Science & Engineering">CSE</option>
                    <option value="Information Technology">IT</option>
                  </select>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="on-leave">On Leave</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFaculty.map((faculty) => (
                  <div
                    key={faculty.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {faculty.name}
                          </h3>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                              faculty.status
                            )}`}
                          >
                            {faculty.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {faculty.designation}
                        </p>
                        <p className="text-sm text-gray-600 mb-2">
                          {faculty.department}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {faculty.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {faculty.phone}
                          </span>
                        </div>
                        <div className="mt-3 space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Attendance:</span>
                            <span className="font-medium">
                              {faculty.attendancePercentage}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Rating:</span>
                            <span className="font-medium">
                              {faculty.averageRating}/5.0
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Students:</span>
                            <span className="font-medium">
                              {faculty.totalStudents}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button className="p-1 text-blue-600 hover:text-blue-800">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-green-600 hover:text-green-800">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-600 hover:text-gray-800">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "attendance" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Faculty Attendance</h3>
                <div className="flex gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Faculty</option>
                    {facultyMembers.map((faculty) => (
                      <option key={faculty.id} value={faculty.id}>
                        {faculty.name}
                      </option>
                    ))}
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Status</option>
                    <option>Present</option>
                    <option>Late</option>
                    <option>Half Day</option>
                    <option>Absent</option>
                  </select>
                </div>
              </div>

              <div className="bg-white border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Faculty
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Check In
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Check Out
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Total Hours
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Remarks
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {facultyAttendance.map((record) => {
                        const faculty = getFacultyById(record.facultyId);
                        return (
                          <tr key={record.id} className="hover:bg-gray-50">
                            <td className="px-4 py-4">
                              <div>
                                <div className="text-sm font-medium text-gray-900">
                                  {faculty?.name}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {faculty?.employeeId}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {new Date(record.date).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {record.checkIn}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {record.checkOut || "-"}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {record.totalHours} hrs
                            </td>
                            <td className="px-4 py-4">
                              <span
                                className={`px-2 py-1 text-xs rounded-full ${getAttendanceStatusColor(
                                  record.status
                                )}`}
                              >
                                {record.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {record.remarks || "-"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "schedule" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Faculty Schedules</h3>
                <div className="flex gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Faculty</option>
                    {facultyMembers.map((faculty) => (
                      <option key={faculty.id} value={faculty.id}>
                        {faculty.name}
                      </option>
                    ))}
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Days</option>
                    <option>Monday</option>
                    <option>Tuesday</option>
                    <option>Wednesday</option>
                    <option>Thursday</option>
                    <option>Friday</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {facultySchedules.map((schedule) => {
                  const faculty = getFacultyById(schedule.facultyId);
                  return (
                    <div
                      key={schedule.id}
                      className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">{schedule.day}</span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              {schedule.timeSlot}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {schedule.subject}
                          </h3>
                          <p className="text-sm text-gray-600 mb-2">
                            {schedule.subjectCode}
                          </p>
                          <div className="flex items-center gap-2 mb-2">
                            <User className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              {faculty?.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <Users className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              {schedule.batch} - {schedule.section}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="w-4 h-4 text-gray-500" />
                            <span className="text-sm text-gray-600">
                              {schedule.classroom}
                            </span>
                          </div>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${
                              schedule.type === "lecture"
                                ? "text-blue-600 bg-blue-100"
                                : schedule.type === "lab"
                                ? "text-green-600 bg-green-100"
                                : "text-purple-600 bg-purple-100"
                            }`}
                          >
                            {schedule.type.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "communication" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Communication History</h3>
                <div className="flex gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Types</option>
                    <option>Individual</option>
                    <option>Broadcast</option>
                    <option>Department</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Priority</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {communications.map((comm) => (
                  <div
                    key={comm.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {comm.subject}
                          </h3>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(
                              comm.priority
                            )}`}
                          >
                            {comm.priority.toUpperCase()}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getCommunicationStatusColor(
                              comm.status
                            )}`}
                          >
                            {comm.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">{comm.content}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-4 h-4" />
                            {comm.type.toUpperCase()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {new Date(comm.sentAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {comm.recipientIds.length} recipients
                          </span>
                          <span className="flex items-center gap-1">
                            <CheckCircle className="w-4 h-4" />
                            {comm.readBy.length} read
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "performance" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Faculty Performance</h3>
                <div className="flex gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Faculty</option>
                    {facultyMembers.map((faculty) => (
                      <option key={faculty.id} value={faculty.id}>
                        {faculty.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {performanceStats.map((performance) => {
                  const faculty = getFacultyById(performance.facultyId);
                  return (
                    <div
                      key={performance.facultyId}
                      className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {faculty?.name}
                          </h3>
                          <p className="text-sm text-gray-600 mb-4">
                            {faculty?.designation}
                          </p>

                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">
                                Classes Completed:
                              </span>
                              <span className="text-sm font-medium">
                                {performance.completedClasses}/
                                {performance.totalClasses}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">
                                Attendance:
                              </span>
                              <span className="text-sm font-medium">
                                {performance.attendancePercentage}%
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">
                                Rating:
                              </span>
                              <span className="text-sm font-medium">
                                {performance.averageRating}/5.0
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">
                                Students:
                              </span>
                              <span className="text-sm font-medium">
                                {performance.totalStudents}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">
                                Deadlines:
                              </span>
                              <span className="text-sm font-medium">
                                {performance.upcomingDeadlines}
                              </span>
                            </div>
                          </div>

                          <div className="mt-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-gray-600">
                                Monthly Progress:
                              </span>
                              <span className="text-sm font-medium">
                                {performance.currentProgress}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{
                                  width: `${performance.currentProgress}%`,
                                }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyManagement;
