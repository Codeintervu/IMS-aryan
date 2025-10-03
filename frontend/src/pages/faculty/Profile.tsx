import React, { useState } from "react";
import {
  User,
  Calendar,
  Clock,
  Bell,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  BookOpen,
  Users,
  MapPin,
  Phone,
  Mail,
  Edit,
  Save,
  X,
  Download,
  Filter,
  Search,
  ChevronDown,
  ChevronUp,
  Award,
  Target,
  BarChart3,
  FileText,
  MessageSquare,
} from "lucide-react";

interface FacultyProfile {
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
  profileImage?: string;
  bio?: string;
}

interface AttendanceRecord {
  id: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  totalHours: number;
  status: "present" | "absent" | "late" | "half-day";
  remarks?: string;
}

interface Schedule {
  id: string;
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

interface Notice {
  id: string;
  title: string;
  content: string;
  priority: "low" | "medium" | "high";
  category: "general" | "academic" | "administrative" | "event";
  publishedBy: string;
  publishedAt: string;
  expiresAt?: string;
  isRead: boolean;
  attachments?: string[];
}

interface PerformanceStats {
  totalClasses: number;
  completedClasses: number;
  attendancePercentage: number;
  averageRating: number;
  totalStudents: number;
  upcomingDeadlines: number;
}

const FacultyProfile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "profile" | "attendance" | "schedule" | "notices"
  >("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");

  const [profile, setProfile] = useState<FacultyProfile>({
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
    bio: "Passionate educator with expertise in computer science fundamentals and research in algorithm optimization.",
  });

  const [attendanceRecords, setAttendanceRecords] = useState<
    AttendanceRecord[]
  >([
    {
      id: "1",
      date: "2024-01-15",
      checkIn: "09:00",
      checkOut: "17:30",
      totalHours: 8.5,
      status: "present",
    },
    {
      id: "2",
      date: "2024-01-14",
      checkIn: "09:15",
      checkOut: "17:00",
      totalHours: 7.75,
      status: "late",
      remarks: "Traffic delay",
    },
    {
      id: "3",
      date: "2024-01-13",
      checkIn: "09:00",
      checkOut: "13:00",
      totalHours: 4,
      status: "half-day",
      remarks: "Medical appointment",
    },
    {
      id: "4",
      date: "2024-01-12",
      checkIn: "09:00",
      checkOut: "17:30",
      totalHours: 8.5,
      status: "present",
    },
    {
      id: "5",
      date: "2024-01-11",
      checkIn: "09:00",
      checkOut: "17:30",
      totalHours: 8.5,
      status: "present",
    },
  ]);

  const [schedule, setSchedule] = useState<Schedule[]>([
    {
      id: "1",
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
      day: "Monday",
      timeSlot: "10:00-11:00",
      subject: "Data Structures Lab",
      subjectCode: "CS201L",
      batch: "BTech CSE 2024",
      section: "Section A",
      classroom: "CS-Lab-1",
      type: "lab",
      status: "scheduled",
    },
    {
      id: "3",
      day: "Tuesday",
      timeSlot: "09:00-10:00",
      subject: "Algorithms",
      subjectCode: "CS301",
      batch: "BTech CSE 2024",
      section: "Section B",
      classroom: "CS-102",
      type: "lecture",
      status: "scheduled",
    },
    {
      id: "4",
      day: "Wednesday",
      timeSlot: "14:00-15:00",
      subject: "Data Structures",
      subjectCode: "CS201",
      batch: "BTech CSE 2024",
      section: "Section A",
      classroom: "CS-101",
      type: "tutorial",
      status: "scheduled",
    },
    {
      id: "5",
      day: "Thursday",
      timeSlot: "09:00-10:00",
      subject: "Algorithms",
      subjectCode: "CS301",
      batch: "BTech CSE 2024",
      section: "Section B",
      classroom: "CS-102",
      type: "lecture",
      status: "scheduled",
    },
    {
      id: "6",
      day: "Friday",
      timeSlot: "10:00-11:00",
      subject: "Algorithms Lab",
      subjectCode: "CS301L",
      batch: "BTech CSE 2024",
      section: "Section B",
      classroom: "CS-Lab-2",
      type: "lab",
      status: "scheduled",
    },
  ]);

  const [notices, setNotices] = useState<Notice[]>([
    {
      id: "1",
      title: "Faculty Development Program - AI & Machine Learning",
      content:
        "A comprehensive 5-day workshop on AI and Machine Learning applications in education. Registration deadline: January 25, 2024.",
      priority: "high",
      category: "academic",
      publishedBy: "Academic Affairs",
      publishedAt: "2024-01-15T10:00:00Z",
      expiresAt: "2024-01-25T23:59:00Z",
      isRead: false,
      attachments: ["fdp_ai_ml.pdf"],
    },
    {
      id: "2",
      title: "Mid-Semester Examination Schedule",
      content:
        "The mid-semester examination schedule has been published. Please review the attached document for detailed information.",
      priority: "high",
      category: "academic",
      publishedBy: "Examination Cell",
      publishedAt: "2024-01-14T14:00:00Z",
      isRead: true,
      attachments: ["exam_schedule.pdf"],
    },
    {
      id: "3",
      title: "Faculty Meeting - Department Review",
      content:
        "Monthly faculty meeting scheduled for January 20, 2024 at 3:00 PM in the conference room. Attendance is mandatory.",
      priority: "medium",
      category: "administrative",
      publishedBy: "HOD - CSE",
      publishedAt: "2024-01-13T16:00:00Z",
      isRead: false,
    },
    {
      id: "4",
      title: "Research Grant Opportunities",
      content:
        "Several research grant opportunities are available for faculty members. Please check the attached document for details.",
      priority: "medium",
      category: "academic",
      publishedBy: "Research & Development",
      publishedAt: "2024-01-12T11:00:00Z",
      isRead: true,
      attachments: ["research_grants.pdf"],
    },
    {
      id: "5",
      title: "Annual Sports Day - Faculty Participation",
      content:
        "Faculty members are encouraged to participate in the annual sports day on February 15, 2024. Registration forms available at the sports office.",
      priority: "low",
      category: "event",
      publishedBy: "Sports Committee",
      publishedAt: "2024-01-10T09:00:00Z",
      isRead: false,
    },
  ]);

  const [performanceStats] = useState<PerformanceStats>({
    totalClasses: 120,
    completedClasses: 115,
    attendancePercentage: 95.8,
    averageRating: 4.6,
    totalStudents: 180,
    upcomingDeadlines: 3,
  });

  const [editProfile, setEditProfile] = useState<FacultyProfile>(profile);

  const filteredAttendance = attendanceRecords.filter((record) => {
    const matchesSearch =
      record.date.includes(searchTerm) ||
      record.remarks?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || record.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority =
      filterPriority === "all" || notice.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const getStatusColor = (status: string) => {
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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "academic":
        return "text-blue-600 bg-blue-100";
      case "administrative":
        return "text-purple-600 bg-purple-100";
      case "event":
        return "text-green-600 bg-green-100";
      case "general":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "lecture":
        return "text-blue-600 bg-blue-100";
      case "lab":
        return "text-green-600 bg-green-100";
      case "tutorial":
        return "text-purple-600 bg-purple-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const handleSaveProfile = () => {
    setProfile(editProfile);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancelEdit = () => {
    setEditProfile(profile);
    setIsEditing(false);
  };

  const markNoticeAsRead = (noticeId: string) => {
    setNotices((prev) =>
      prev.map((notice) =>
        notice.id === noticeId ? { ...notice, isRead: true } : notice
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Faculty Profile</h1>
          <p className="text-gray-600">
            Manage your profile, view attendance, schedule, and college notices
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <Download className="w-4 h-4" />
            Export Data
          </button>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Attendance</p>
              <p className="text-2xl font-semibold text-gray-900">
                {performanceStats.attendancePercentage}%
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Classes Completed
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {performanceStats.completedClasses}/
                {performanceStats.totalClasses}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Average Rating
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {performanceStats.averageRating}/5.0
              </p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <Award className="w-6 h-6 text-yellow-600" />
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
                {performanceStats.totalStudents}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "profile"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <User className="w-4 h-4" />
              Profile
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
              onClick={() => setActiveTab("notices")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "notices"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Bell className="w-4 h-4" />
              Notices
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Personal Information</h3>
                <div className="flex gap-2">
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                    >
                      <Edit className="w-4 h-4" />
                      Edit Profile
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleSaveProfile}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-700"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editProfile.name}
                        onChange={(e) =>
                          setEditProfile({
                            ...editProfile,
                            name: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editProfile.email}
                        onChange={(e) =>
                          setEditProfile({
                            ...editProfile,
                            email: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editProfile.phone}
                        onChange={(e) =>
                          setEditProfile({
                            ...editProfile,
                            phone: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.phone}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Department
                    </label>
                    <p className="text-gray-900">{profile.department}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Designation
                    </label>
                    <p className="text-gray-900">{profile.designation}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Employee ID
                    </label>
                    <p className="text-gray-900">{profile.employeeId}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Joining Date
                    </label>
                    <p className="text-gray-900">
                      {new Date(profile.joiningDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Qualification
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editProfile.qualification}
                        onChange={(e) =>
                          setEditProfile({
                            ...editProfile,
                            qualification: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.qualification}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Specialization
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editProfile.specialization}
                        onChange={(e) =>
                          setEditProfile({
                            ...editProfile,
                            specialization: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <p className="text-gray-900">{profile.specialization}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Experience
                    </label>
                    <p className="text-gray-900">{profile.experience} years</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bio
                </label>
                {isEditing ? (
                  <textarea
                    value={editProfile.bio}
                    onChange={(e) =>
                      setEditProfile({ ...editProfile, bio: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                ) : (
                  <p className="text-gray-900">{profile.bio}</p>
                )}
              </div>
            </div>
          )}

          {activeTab === "attendance" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Attendance Records</h3>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search records..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="present">Present</option>
                    <option value="late">Late</option>
                    <option value="half-day">Half Day</option>
                    <option value="absent">Absent</option>
                  </select>
                </div>
              </div>

              <div className="bg-white border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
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
                      {filteredAttendance.map((record) => (
                        <tr key={record.id} className="hover:bg-gray-50">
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
                              className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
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
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "schedule" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Class Schedule</h3>
                <div className="flex gap-2">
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
                {schedule.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-5 h-5 text-blue-500" />
                          <span className="font-medium">{classItem.day}</span>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {classItem.timeSlot}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {classItem.subject}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {classItem.subjectCode}
                        </p>
                        <div className="flex items-center gap-2 mb-2">
                          <Users className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {classItem.batch} - {classItem.section}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {classItem.classroom}
                          </span>
                        </div>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${getTypeColor(
                            classItem.type
                          )}`}
                        >
                          {classItem.type.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "notices" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">College Notices</h3>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search notices..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <select
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Priority</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {filteredNotices.map((notice) => (
                  <div
                    key={notice.id}
                    className={`bg-white border rounded-lg p-6 hover:shadow-md transition-shadow ${
                      !notice.isRead ? "border-l-4 border-l-blue-500" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {notice.title}
                          </h3>
                          {!notice.isRead && (
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(
                              notice.priority
                            )}`}
                          >
                            {notice.priority.toUpperCase()}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(
                              notice.category
                            )}`}
                          >
                            {notice.category.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">{notice.content}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {notice.publishedBy}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {new Date(notice.publishedAt).toLocaleDateString()}
                          </span>
                          {notice.expiresAt && (
                            <span className="flex items-center gap-1">
                              <AlertCircle className="w-4 h-4" />
                              Expires:{" "}
                              {new Date(notice.expiresAt).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                        {notice.attachments &&
                          notice.attachments.length > 0 && (
                            <div className="mt-3">
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-gray-500" />
                                <span className="text-sm text-gray-600">
                                  Attachments:
                                </span>
                                {notice.attachments.map((attachment, index) => (
                                  <button
                                    key={index}
                                    className="text-blue-600 hover:text-blue-800 text-sm underline"
                                  >
                                    {attachment}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => markNoticeAsRead(notice.id)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyProfile;
