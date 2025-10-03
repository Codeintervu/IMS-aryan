import React, { useEffect, useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  FileSpreadsheet,
  Award,
  TrendingUp,
} from "lucide-react";

interface Marksheet {
  _id: string;
  studentId: string;
  studentName: string;
  subject: string;
  examType: string;
  marksObtained: number;
  totalMarks: number;
  grade: string;
  semester: string;
  academicYear: string;
}

const MarksheetsPage: React.FC = () => {
  const [marksheets, setMarksheets] = useState<Marksheet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [form, setForm] = useState({
    studentId: "",
    studentName: "",
    subject: "",
    examType: "",
    marksObtained: 0,
    totalMarks: 100,
    semester: "",
    academicYear: new Date().getFullYear().toString(),
  });

  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Computer Programming",
    "Data Structures",
    "Algorithms",
  ];
  const examTypes = ["Midterm", "Final", "Quiz", "Assignment", "Project"];
  const semesters = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

  // Mock data
  const mockMarksheets: Marksheet[] = [
    {
      _id: "1",
      studentId: "STU001",
      studentName: "John Doe",
      subject: "Mathematics",
      examType: "Final",
      marksObtained: 85,
      totalMarks: 100,
      grade: "A",
      semester: "1st",
      academicYear: "2025",
    },
    {
      _id: "2",
      studentId: "STU002",
      studentName: "Jane Smith",
      subject: "Physics",
      examType: "Midterm",
      marksObtained: 78,
      totalMarks: 100,
      grade: "B+",
      semester: "1st",
      academicYear: "2025",
    },
    {
      _id: "3",
      studentId: "STU003",
      studentName: "Mike Johnson",
      subject: "Computer Programming",
      examType: "Final",
      marksObtained: 92,
      totalMarks: 100,
      grade: "A+",
      semester: "2nd",
      academicYear: "2025",
    },
    {
      _id: "4",
      studentId: "STU004",
      studentName: "Sarah Wilson",
      subject: "Data Structures",
      examType: "Quiz",
      marksObtained: 65,
      totalMarks: 100,
      grade: "B",
      semester: "2nd",
      academicYear: "2025",
    },
    {
      _id: "5",
      studentId: "STU005",
      studentName: "David Brown",
      subject: "Algorithms",
      examType: "Assignment",
      marksObtained: 88,
      totalMarks: 100,
      grade: "A",
      semester: "3rd",
      academicYear: "2025",
    },
  ];

  function loadMarksheets() {
    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      let filteredMarksheets = [...mockMarksheets];

      // Apply search filter
      if (search) {
        filteredMarksheets = filteredMarksheets.filter(
          (m) =>
            m.studentName.toLowerCase().includes(search.toLowerCase()) ||
            m.studentId.toLowerCase().includes(search.toLowerCase()) ||
            m.subject.toLowerCase().includes(search.toLowerCase())
        );
      }

      // Apply subject filter
      if (subjectFilter) {
        filteredMarksheets = filteredMarksheets.filter(
          (m) => m.subject === subjectFilter
        );
      }

      // Apply semester filter
      if (semesterFilter) {
        filteredMarksheets = filteredMarksheets.filter(
          (m) => m.semester === semesterFilter
        );
      }

      // Apply pagination
      const startIndex = (page - 1) * 10;
      const endIndex = startIndex + 10;
      const paginatedMarksheets = filteredMarksheets.slice(
        startIndex,
        endIndex
      );

      setMarksheets(paginatedMarksheets);
      setTotalPages(Math.ceil(filteredMarksheets.length / 10));
      setLoading(false);
    }, 500);
  }

  useEffect(() => {
    loadMarksheets();
  }, [search, subjectFilter, semesterFilter, page]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Simulate API delay
    setTimeout(() => {
      if (editingId) {
        // Update existing marksheet
        const index = mockMarksheets.findIndex((m) => m._id === editingId);
        if (index !== -1) {
          const updatedMarksheet = { ...mockMarksheets[index], ...form };
          updatedMarksheet.grade = calculateGrade(
            updatedMarksheet.marksObtained,
            updatedMarksheet.totalMarks
          );
          mockMarksheets[index] = updatedMarksheet;
        }
      } else {
        // Add new marksheet
        const newMarksheet: Marksheet = {
          _id: Date.now().toString(),
          ...form,
          grade: calculateGrade(form.marksObtained, form.totalMarks),
        };
        mockMarksheets.push(newMarksheet);
      }

      setShowForm(false);
      setEditingId(null);
      setForm({
        studentId: "",
        studentName: "",
        subject: "",
        examType: "",
        marksObtained: 0,
        totalMarks: 100,
        semester: "",
        academicYear: new Date().getFullYear().toString(),
      });
      loadMarksheets();
    }, 500);
  }

  function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this marksheet record?"))
      return;

    // Simulate API delay
    setTimeout(() => {
      const index = mockMarksheets.findIndex((m) => m._id === id);
      if (index !== -1) {
        mockMarksheets.splice(index, 1);
      }
      loadMarksheets();
    }, 300);
  }

  function handleEdit(marksheet: Marksheet) {
    setForm({
      studentId: marksheet.studentId,
      studentName: marksheet.studentName,
      subject: marksheet.subject,
      examType: marksheet.examType,
      marksObtained: marksheet.marksObtained,
      totalMarks: marksheet.totalMarks,
      semester: marksheet.semester,
      academicYear: marksheet.academicYear,
    });
    setEditingId(marksheet._id);
    setShowForm(true);
  }

  function calculateGrade(marks: number, total: number): string {
    const percentage = (marks / total) * 100;
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C+";
    if (percentage >= 40) return "C";
    return "F";
  }

  function getGradeColor(grade: string): string {
    switch (grade) {
      case "A+":
      case "A":
        return "bg-green-100 text-green-800";
      case "B+":
      case "B":
        return "bg-blue-100 text-blue-800";
      case "C+":
      case "C":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-red-100 text-red-800";
    }
  }

  const averageMarks =
    marksheets.length > 0
      ? marksheets.reduce((sum, m) => sum + m.marksObtained, 0) /
        marksheets.length
      : 0;

  const passRate =
    marksheets.length > 0
      ? (marksheets.filter((m) => m.marksObtained >= 40).length /
          marksheets.length) *
        100
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Marksheets Management</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Marks
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileSpreadsheet className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Records</p>
              <p className="text-2xl font-semibold text-gray-900">
                {marksheets.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Award className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Marks</p>
              <p className="text-2xl font-semibold text-gray-900">
                {averageMarks.toFixed(1)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pass Rate</p>
              <p className="text-2xl font-semibold text-gray-900">
                {passRate.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Award className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Top Grade</p>
              <p className="text-2xl font-semibold text-gray-900">
                {marksheets.length > 0
                  ? calculateGrade(
                      Math.max(...marksheets.map((m) => m.marksObtained)),
                      100
                    )
                  : "-"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Subjects</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
          <select
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Semesters</option>
            {semesters.map((semester) => (
              <option key={semester} value={semester}>
                {semester}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setSearch("");
              setSubjectFilter("");
              setSemesterFilter("");
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Marksheets List */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Subject
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Exam Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Marks
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Grade
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Semester
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-4 text-center text-gray-500"
                  >
                    Loading...
                  </td>
                </tr>
              ) : marksheets.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-4 text-center text-gray-500"
                  >
                    No marksheet records found
                  </td>
                </tr>
              ) : (
                marksheets.map((marksheet) => (
                  <tr key={marksheet._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {marksheet.studentName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {marksheet.studentId}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {marksheet.subject}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {marksheet.examType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {marksheet.marksObtained}/{marksheet.totalMarks}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(
                          marksheet.grade
                        )}`}
                      >
                        {marksheet.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {marksheet.semester}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(marksheet)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(marksheet._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= totalPages}
                className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
              >
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Page <span className="font-medium">{page}</span> of{" "}
                  <span className="font-medium">{totalPages}</span>
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page >= totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Next
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingId ? "Edit Marksheet Record" : "Add Marksheet Record"}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Student ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.studentId}
                    onChange={(e) =>
                      setForm({ ...form, studentId: e.target.value })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.studentName}
                    onChange={(e) =>
                      setForm({ ...form, studentName: e.target.value })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Subject *
                  </label>
                  <select
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Subject</option>
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Exam Type *
                  </label>
                  <select
                    required
                    value={form.examType}
                    onChange={(e) =>
                      setForm({ ...form, examType: e.target.value })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Exam Type</option>
                    {examTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Marks Obtained *
                    </label>
                    <input
                      type="number"
                      min="0"
                      max={form.totalMarks}
                      required
                      value={form.marksObtained}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          marksObtained: parseInt(e.target.value) || 0,
                        })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Total Marks *
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={form.totalMarks}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          totalMarks: parseInt(e.target.value) || 100,
                        })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Semester *
                  </label>
                  <select
                    required
                    value={form.semester}
                    onChange={(e) =>
                      setForm({ ...form, semester: e.target.value })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select Semester</option>
                    {semesters.map((semester) => (
                      <option key={semester} value={semester}>
                        {semester}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Academic Year *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.academicYear}
                    onChange={(e) =>
                      setForm({ ...form, academicYear: e.target.value })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingId(null);
                      setForm({
                        studentId: "",
                        studentName: "",
                        subject: "",
                        examType: "",
                        marksObtained: 0,
                        totalMarks: 100,
                        semester: "",
                        academicYear: new Date().getFullYear().toString(),
                      });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    {editingId ? "Update" : "Add"} Record
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarksheetsPage;
