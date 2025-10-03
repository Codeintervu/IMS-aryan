import React, { useState } from "react";
import {
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Calendar,
  Download,
  Upload,
  Search,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  CheckSquare,
  Square,
} from "lucide-react";

interface Student {
  id: string;
  rollNumber: string;
  name: string;
  email: string;
  phone: string;
  attendance: number;
  totalClasses: number;
  percentage: number;
}

interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  status: "present" | "absent" | "late";
  timestamp: string;
  remarks?: string;
}

interface ClassSession {
  id: string;
  subject: string;
  batch: string;
  section: string;
  classroom: string;
  date: string;
  time: string;
  status: "scheduled" | "ongoing" | "completed";
  totalStudents: number;
  presentCount: number;
  absentCount: number;
}

const FacultyAttendance: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"mark" | "history" | "reports">(
    "mark"
  );
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [, setMarkAllPresent] = useState(false);

  const [students] = useState<Student[]>([
    {
      id: "1",
      rollNumber: "CS2024001",
      name: "John Doe",
      email: "john.doe@student.edu",
      phone: "+91 98765 43210",
      attendance: 45,
      totalClasses: 50,
      percentage: 90,
    },
    {
      id: "2",
      rollNumber: "CS2024002",
      name: "Jane Smith",
      email: "jane.smith@student.edu",
      phone: "+91 98765 43211",
      attendance: 48,
      totalClasses: 50,
      percentage: 96,
    },
    {
      id: "3",
      rollNumber: "CS2024003",
      name: "Mike Johnson",
      email: "mike.johnson@student.edu",
      phone: "+91 98765 43212",
      attendance: 42,
      totalClasses: 50,
      percentage: 84,
    },
    {
      id: "4",
      rollNumber: "CS2024004",
      name: "Sarah Wilson",
      email: "sarah.wilson@student.edu",
      phone: "+91 98765 43213",
      attendance: 50,
      totalClasses: 50,
      percentage: 100,
    },
    {
      id: "5",
      rollNumber: "CS2024005",
      name: "David Brown",
      email: "david.brown@student.edu",
      phone: "+91 98765 43214",
      attendance: 38,
      totalClasses: 50,
      percentage: 76,
    },
  ]);

  const [, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [classSessions] = useState<ClassSession[]>([
    {
      id: "1",
      subject: "Data Structures",
      batch: "BTech CSE 2024",
      section: "Section A",
      classroom: "CS-101",
      date: "2024-01-15",
      time: "09:00-10:00",
      status: "completed",
      totalStudents: 30,
      presentCount: 28,
      absentCount: 2,
    },
    {
      id: "2",
      subject: "Algorithms",
      batch: "BTech CSE 2024",
      section: "Section A",
      classroom: "CS-102",
      date: "2024-01-16",
      time: "10:00-11:00",
      status: "ongoing",
      totalStudents: 30,
      presentCount: 25,
      absentCount: 5,
    },
    {
      id: "3",
      subject: "Database Systems",
      batch: "BTech CSE 2024",
      section: "Section B",
      classroom: "CS-103",
      date: "2024-01-17",
      time: "11:00-12:00",
      status: "scheduled",
      totalStudents: 30,
      presentCount: 0,
      absentCount: 0,
    },
  ]);

  const [studentAttendance, setStudentAttendance] = useState<
    Record<string, "present" | "absent" | "late">
  >({});

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterStatus === "all") return matchesSearch;
    if (filterStatus === "low-attendance")
      return matchesSearch && student.percentage < 75;
    if (filterStatus === "excellent")
      return matchesSearch && student.percentage >= 90;

    return matchesSearch;
  });

  const handleMarkAttendance = (
    studentId: string,
    status: "present" | "absent" | "late"
  ) => {
    setStudentAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleMarkAllPresent = () => {
    const newAttendance: Record<string, "present" | "absent" | "late"> = {};
    students.forEach((student) => {
      newAttendance[student.id] = "present";
    });
    setStudentAttendance(newAttendance);
    setMarkAllPresent(true);
  };

  const handleMarkAllAbsent = () => {
    const newAttendance: Record<string, "present" | "absent" | "late"> = {};
    students.forEach((student) => {
      newAttendance[student.id] = "absent";
    });
    setStudentAttendance(newAttendance);
    setMarkAllPresent(false);
  };

  const handleSubmitAttendance = () => {
    // Simulate API call
    const records: AttendanceRecord[] = students.map((student) => ({
      id: Date.now().toString() + student.id,
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      status: studentAttendance[student.id] || "absent",
      timestamp: new Date().toISOString(),
    }));

    setAttendanceRecords((prev) => [...prev, ...records]);

    // Reset form
    setStudentAttendance({});
    setMarkAllPresent(false);

    alert("Attendance marked successfully!");
  };

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600 bg-green-100";
    if (percentage >= 75) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "absent":
        return <XCircle className="w-5 h-5 text-red-500" />;
      case "late":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <Square className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Attendance Management</h1>
          <p className="text-gray-600">
            Mark attendance, view history, and generate reports
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <Upload className="w-4 h-4" />
            Import Data
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("mark")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "mark"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Users className="w-4 h-4" />
              Mark Attendance
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "history"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Calendar className="w-4 h-4" />
              Attendance History
            </button>
            <button
              onClick={() => setActiveTab("reports")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "reports"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Reports & Analytics
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "mark" && (
            <div className="space-y-6">
              {/* Class Selection */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-4">Select Class Session</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {classSessions.map((session) => (
                    <div
                      key={session.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedClass === session.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedClass(session.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{session.subject}</h4>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            session.status === "completed"
                              ? "bg-green-100 text-green-800"
                              : session.status === "ongoing"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {session.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {session.batch} - {session.section}
                      </p>
                      <p className="text-sm text-gray-500">
                        {session.classroom} • {session.date} • {session.time}
                      </p>
                      {session.status === "completed" && (
                        <p className="text-sm text-gray-500 mt-1">
                          {session.presentCount}/{session.totalStudents} present
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Attendance Marking Interface */}
              {selectedClass && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Mark Attendance</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={handleMarkAllPresent}
                        className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
                      >
                        Mark All Present
                      </button>
                      <button
                        onClick={handleMarkAllAbsent}
                        className="px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700"
                      >
                        Mark All Absent
                      </button>
                    </div>
                  </div>

                  {/* Search and Filter */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="text"
                          placeholder="Search students..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Students</option>
                      <option value="low-attendance">
                        Low Attendance (&lt;75%)
                      </option>
                      <option value="excellent">Excellent (&gt;90%)</option>
                    </select>
                  </div>

                  {/* Student List */}
                  <div className="bg-white border rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Student
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Roll Number
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Current Attendance
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {filteredStudents.map((student) => (
                            <tr key={student.id} className="hover:bg-gray-50">
                              <td className="px-4 py-4">
                                <div>
                                  <div className="text-sm font-medium text-gray-900">
                                    {student.name}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {student.email}
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-4 text-sm text-gray-900">
                                {student.rollNumber}
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-gray-900">
                                    {student.attendance}/{student.totalClasses}
                                  </span>
                                  <span
                                    className={`px-2 py-1 text-xs rounded-full ${getAttendanceColor(
                                      student.percentage
                                    )}`}
                                  >
                                    {student.percentage}%
                                  </span>
                                </div>
                              </td>
                              <td className="px-4 py-4">
                                {getStatusIcon(studentAttendance[student.id])}
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() =>
                                      handleMarkAttendance(
                                        student.id,
                                        "present"
                                      )
                                    }
                                    className={`p-1 rounded ${
                                      studentAttendance[student.id] ===
                                      "present"
                                        ? "bg-green-100 text-green-600"
                                        : "text-gray-400 hover:text-green-600"
                                    }`}
                                  >
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleMarkAttendance(student.id, "late")
                                    }
                                    className={`p-1 rounded ${
                                      studentAttendance[student.id] === "late"
                                        ? "bg-yellow-100 text-yellow-600"
                                        : "text-gray-400 hover:text-yellow-600"
                                    }`}
                                  >
                                    <Clock className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleMarkAttendance(student.id, "absent")
                                    }
                                    className={`p-1 rounded ${
                                      studentAttendance[student.id] === "absent"
                                        ? "bg-red-100 text-red-600"
                                        : "text-gray-400 hover:text-red-600"
                                    }`}
                                  >
                                    <XCircle className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end">
                    <button
                      onClick={handleSubmitAttendance}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                    >
                      <CheckSquare className="w-4 h-4" />
                      Submit Attendance
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "history" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Attendance History</h3>
                <div className="flex gap-2">
                  <input
                    type="date"
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Subjects</option>
                    <option>Data Structures</option>
                    <option>Algorithms</option>
                    <option>Database Systems</option>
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
                          Subject
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Batch/Section
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Present
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Absent
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Percentage
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {classSessions.map((session) => (
                        <tr key={session.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {session.date}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {session.subject}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {session.batch} - {session.section}
                          </td>
                          <td className="px-4 py-4 text-sm text-green-600">
                            {session.presentCount}
                          </td>
                          <td className="px-4 py-4 text-sm text-red-600">
                            {session.absentCount}
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-sm text-gray-900">
                              {Math.round(
                                (session.presentCount / session.totalStudents) *
                                  100
                              )}
                              %
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Average Attendance
                      </p>
                      <p className="text-2xl font-semibold text-gray-900">
                        87.5%
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-500" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Total Classes
                      </p>
                      <p className="text-2xl font-semibold text-gray-900">
                        150
                      </p>
                    </div>
                    <Calendar className="w-8 h-8 text-blue-500" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Low Attendance Students
                      </p>
                      <p className="text-2xl font-semibold text-gray-900">5</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">
                  Student Attendance Summary
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Student
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Roll Number
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Present
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Total Classes
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Percentage
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {students.map((student) => (
                        <tr key={student.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4">
                            <div className="text-sm font-medium text-gray-900">
                              {student.name}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {student.rollNumber}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {student.attendance}
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {student.totalClasses}
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${getAttendanceColor(
                                student.percentage
                              )}`}
                            >
                              {student.percentage}%
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`text-xs font-medium ${
                                student.percentage >= 75
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {student.percentage >= 75 ? "Good" : "Low"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacultyAttendance;
