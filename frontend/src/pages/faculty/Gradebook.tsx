import React, { useState } from "react";
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Search,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Award,
  Users,
} from "lucide-react";

interface Student {
  id: string;
  rollNumber: string;
  name: string;
  email: string;
  marks: Record<string, number>;
  totalMarks: number;
  percentage: number;
  grade: string;
  rank: number;
}

interface Exam {
  id: string;
  name: string;
  type: "unit_test" | "mid_term" | "final" | "assignment" | "project";
  subject: string;
  batch: string;
  section: string;
  maxMarks: number;
  date: string;
  status: "scheduled" | "ongoing" | "completed" | "graded";
  totalStudents: number;
  gradedStudents: number;
}

interface GradebookEntry {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  examId: string;
  examName: string;
  marks: number;
  maxMarks: number;
  percentage: number;
  grade: string;
  remarks?: string;
  timestamp: string;
}

const FacultyGradebook: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"entry" | "view" | "analytics">(
    "entry"
  );
  const [selectedExam, setSelectedExam] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGrade, setFilterGrade] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<GradebookEntry | null>(null);

  const [students, setStudents] = useState<Student[]>([
    {
      id: "1",
      rollNumber: "CS2024001",
      name: "John Doe",
      email: "john.doe@student.edu",
      marks: { exam1: 85, exam2: 92, exam3: 78 },
      totalMarks: 255,
      percentage: 85,
      grade: "A",
      rank: 1,
    },
    {
      id: "2",
      rollNumber: "CS2024002",
      name: "Jane Smith",
      email: "jane.smith@student.edu",
      marks: { exam1: 90, exam2: 88, exam3: 95 },
      totalMarks: 273,
      percentage: 91,
      grade: "A+",
      rank: 2,
    },
    {
      id: "3",
      rollNumber: "CS2024003",
      name: "Mike Johnson",
      email: "mike.johnson@student.edu",
      marks: { exam1: 75, exam2: 82, exam3: 88 },
      totalMarks: 245,
      percentage: 81.67,
      grade: "A-",
      rank: 3,
    },
    {
      id: "4",
      rollNumber: "CS2024004",
      name: "Sarah Wilson",
      email: "sarah.wilson@student.edu",
      marks: { exam1: 92, exam2: 95, exam3: 90 },
      totalMarks: 277,
      percentage: 92.33,
      grade: "A+",
      rank: 4,
    },
    {
      id: "5",
      rollNumber: "CS2024005",
      name: "David Brown",
      email: "david.brown@student.edu",
      marks: { exam1: 65, exam2: 70, exam3: 72 },
      totalMarks: 207,
      percentage: 69,
      grade: "B",
      rank: 5,
    },
  ]);

  const [exams] = useState<Exam[]>([
    {
      id: "1",
      name: "Unit Test 1",
      type: "unit_test",
      subject: "Data Structures",
      batch: "BTech CSE 2024",
      section: "Section A",
      maxMarks: 100,
      date: "2024-01-15",
      status: "completed",
      totalStudents: 30,
      gradedStudents: 30,
    },
    {
      id: "2",
      name: "Mid-Term Exam",
      type: "mid_term",
      subject: "Data Structures",
      batch: "BTech CSE 2024",
      section: "Section A",
      maxMarks: 100,
      date: "2024-02-20",
      status: "ongoing",
      totalStudents: 30,
      gradedStudents: 15,
    },
    {
      id: "3",
      name: "Assignment 1",
      type: "assignment",
      subject: "Algorithms",
      batch: "BTech CSE 2024",
      section: "Section A",
      maxMarks: 50,
      date: "2024-01-25",
      status: "graded",
      totalStudents: 30,
      gradedStudents: 30,
    },
  ]);

  const [gradebookEntries, setGradebookEntries] = useState<GradebookEntry[]>(
    []
  );
  const [formData, setFormData] = useState({
    studentId: "",
    examId: "",
    marks: "",
    maxMarks: "",
    remarks: "",
  });

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterGrade === "all") return matchesSearch;
    if (filterGrade === "A+") return matchesSearch && student.grade === "A+";
    if (filterGrade === "A") return matchesSearch && student.grade === "A";
    if (filterGrade === "B") return matchesSearch && student.grade === "B";
    if (filterGrade === "C") return matchesSearch && student.grade === "C";
    if (filterGrade === "F") return matchesSearch && student.grade === "F";

    return matchesSearch;
  });

  const calculateGrade = (percentage: number): string => {
    if (percentage >= 95) return "A+";
    if (percentage >= 90) return "A";
    if (percentage >= 85) return "A-";
    if (percentage >= 80) return "B+";
    if (percentage >= 75) return "B";
    if (percentage >= 70) return "B-";
    if (percentage >= 65) return "C+";
    if (percentage >= 60) return "C";
    if (percentage >= 55) return "C-";
    if (percentage >= 50) return "D";
    return "F";
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+":
      case "A":
        return "text-green-600 bg-green-100";
      case "A-":
      case "B+":
      case "B":
        return "text-blue-600 bg-blue-100";
      case "B-":
      case "C+":
      case "C":
        return "text-yellow-600 bg-yellow-100";
      case "C-":
      case "D":
        return "text-orange-600 bg-orange-100";
      case "F":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-100";
      case "ongoing":
        return "text-blue-600 bg-blue-100";
      case "graded":
        return "text-purple-600 bg-purple-100";
      case "scheduled":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.studentId || !formData.examId || !formData.marks) {
      alert("Please fill in all required fields");
      return;
    }

    const marks = parseFloat(formData.marks);
    const maxMarks = parseFloat(formData.maxMarks);
    const percentage = (marks / maxMarks) * 100;
    const grade = calculateGrade(percentage);

    const newEntry: GradebookEntry = {
      id: Date.now().toString(),
      studentId: formData.studentId,
      studentName:
        students.find((s) => s.id === formData.studentId)?.name || "",
      rollNumber:
        students.find((s) => s.id === formData.studentId)?.rollNumber || "",
      examId: formData.examId,
      examName: exams.find((e) => e.id === formData.examId)?.name || "",
      marks,
      maxMarks,
      percentage,
      grade,
      remarks: formData.remarks,
      timestamp: new Date().toISOString(),
    };

    setGradebookEntries((prev) => [...prev, newEntry]);

    // Update student's marks
    setStudents((prev) =>
      prev.map((student) => {
        if (student.id === formData.studentId) {
          const updatedMarks = { ...student.marks, [formData.examId]: marks };
          const totalMarks = Object.values(updatedMarks).reduce(
            (sum, mark) => sum + mark,
            0
          );
          const avgPercentage =
            (totalMarks / (Object.keys(updatedMarks).length * maxMarks)) * 100;
          const avgGrade = calculateGrade(avgPercentage);

          return {
            ...student,
            marks: updatedMarks,
            totalMarks,
            percentage: avgPercentage,
            grade: avgGrade,
          };
        }
        return student;
      })
    );

    // Reset form
    setFormData({
      studentId: "",
      examId: "",
      marks: "",
      maxMarks: "",
      remarks: "",
    });
    setShowForm(false);
    setEditingEntry(null);

    alert("Marks entered successfully!");
  };

  const handleEdit = (entry: GradebookEntry) => {
    setEditingEntry(entry);
    setFormData({
      studentId: entry.studentId,
      examId: entry.examId,
      marks: entry.marks.toString(),
      maxMarks: entry.maxMarks.toString(),
      remarks: entry.remarks || "",
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this entry?")) {
      setGradebookEntries((prev) => prev.filter((entry) => entry.id !== id));
      alert("Entry deleted successfully!");
    }
  };

  const calculateClassStats = () => {
    const totalStudents = students.length;
    const avgPercentage =
      students.reduce((sum, student) => sum + student.percentage, 0) /
      totalStudents;
    const highestMarks = Math.max(...students.map((s) => s.totalMarks));
    const lowestMarks = Math.min(...students.map((s) => s.totalMarks));

    return {
      totalStudents,
      avgPercentage: Math.round(avgPercentage * 100) / 100,
      highestMarks,
      lowestMarks,
    };
  };

  const stats = calculateClassStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">
            Gradebook & Examination Management
          </h1>
          <p className="text-gray-600">
            Enter marks, view grades, and analyze student performance
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700">
            <Download className="w-4 h-4" />
            Export Grades
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <Upload className="w-4 h-4" />
            Import Marks
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700"
          >
            <Plus className="w-4 h-4" />
            Add Entry
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("entry")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "entry"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Plus className="w-4 h-4" />
              Marks Entry
            </button>
            <button
              onClick={() => setActiveTab("view")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "view"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              View Grades
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "analytics"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Analytics
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "entry" && (
            <div className="space-y-6">
              {/* Exam Selection */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-4">Select Exam</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {exams.map((exam) => (
                    <div
                      key={exam.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedExam === exam.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedExam(exam.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{exam.name}</h4>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                            exam.status
                          )}`}
                        >
                          {exam.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{exam.subject}</p>
                      <p className="text-sm text-gray-500">
                        {exam.batch} - {exam.section}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-gray-500">
                          Max: {exam.maxMarks} marks
                        </span>
                        <span className="text-sm text-gray-500">
                          {exam.gradedStudents}/{exam.totalStudents} graded
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Marks Entry Form */}
              {selectedExam && (
                <div className="bg-white border rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">Enter Marks</h3>

                  {/* Search and Filter */}
                  <div className="flex gap-4 mb-6">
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
                      value={filterGrade}
                      onChange={(e) => setFilterGrade(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Grades</option>
                      <option value="A+">A+</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="F">F</option>
                    </select>
                  </div>

                  {/* Student List with Marks Entry */}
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
                            Current Grade
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Marks
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Grade
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredStudents.map((student) => {
                          const existingEntry = gradebookEntries.find(
                            (entry) =>
                              entry.studentId === student.id &&
                              entry.examId === selectedExam
                          );
                          const marks = existingEntry?.marks || 0;
                          const maxMarks =
                            exams.find((e) => e.id === selectedExam)
                              ?.maxMarks || 100;
                          const percentage = (marks / maxMarks) * 100;
                          const grade = calculateGrade(percentage);

                          return (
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
                                <span
                                  className={`px-2 py-1 text-xs rounded-full ${getGradeColor(
                                    student.grade
                                  )}`}
                                >
                                  {student.grade}
                                </span>
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex items-center gap-2">
                                  <input
                                    type="number"
                                    min="0"
                                    max={maxMarks}
                                    value={marks}
                                    onChange={(e) => {
                                      const newMarks =
                                        parseFloat(e.target.value) || 0;
                                      const newPercentage =
                                        (newMarks / maxMarks) * 100;
                                      const newGrade =
                                        calculateGrade(newPercentage);

                                      // Update or create entry
                                      setGradebookEntries((prev) => {
                                        const existing = prev.find(
                                          (entry) =>
                                            entry.studentId === student.id &&
                                            entry.examId === selectedExam
                                        );

                                        if (existing) {
                                          return prev.map((entry) =>
                                            entry.id === existing.id
                                              ? {
                                                  ...entry,
                                                  marks: newMarks,
                                                  percentage: newPercentage,
                                                  grade: newGrade,
                                                }
                                              : entry
                                          );
                                        } else {
                                          const newEntry: GradebookEntry = {
                                            id:
                                              Date.now().toString() +
                                              student.id,
                                            studentId: student.id,
                                            studentName: student.name,
                                            rollNumber: student.rollNumber,
                                            examId: selectedExam,
                                            examName:
                                              exams.find(
                                                (e) => e.id === selectedExam
                                              )?.name || "",
                                            marks: newMarks,
                                            maxMarks,
                                            percentage: newPercentage,
                                            grade: newGrade,
                                            timestamp: new Date().toISOString(),
                                          };
                                          return [...prev, newEntry];
                                        }
                                      });
                                    }}
                                    className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                                    placeholder="0"
                                  />
                                  <span className="text-sm text-gray-500">
                                    / {maxMarks}
                                  </span>
                                </div>
                              </td>
                              <td className="px-4 py-4">
                                <span
                                  className={`px-2 py-1 text-xs rounded-full ${getGradeColor(
                                    grade
                                  )}`}
                                >
                                  {grade}
                                </span>
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleEdit(existingEntry!)}
                                    className="p-1 text-blue-600 hover:text-blue-800"
                                    disabled={!existingEntry}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleDelete(existingEntry!.id)
                                    }
                                    className="p-1 text-red-600 hover:text-red-800"
                                    disabled={!existingEntry}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "view" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Student Grades</h3>
                <div className="flex gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Subjects</option>
                    <option>Data Structures</option>
                    <option>Algorithms</option>
                    <option>Database Systems</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Exams</option>
                    <option>Unit Test 1</option>
                    <option>Mid-Term Exam</option>
                    <option>Final Exam</option>
                  </select>
                </div>
              </div>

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
                          Total Marks
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Percentage
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Grade
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Rank
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {students
                        .sort((a, b) => b.totalMarks - a.totalMarks)
                        .map((student, index) => (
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
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {student.totalMarks}
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              {student.percentage.toFixed(2)}%
                            </td>
                            <td className="px-4 py-4">
                              <span
                                className={`px-2 py-1 text-xs rounded-full ${getGradeColor(
                                  student.grade
                                )}`}
                              >
                                {student.grade}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-900">
                              #{index + 1}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-6">
              {/* Performance Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Total Students
                      </p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {stats.totalStudents}
                      </p>
                    </div>
                    <Users className="w-8 h-8 text-blue-500" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Average Percentage
                      </p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {stats.avgPercentage}%
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-500" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Highest Marks
                      </p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {stats.highestMarks}
                      </p>
                    </div>
                    <Award className="w-8 h-8 text-yellow-500" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Lowest Marks
                      </p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {stats.lowestMarks}
                      </p>
                    </div>
                    <TrendingDown className="w-8 h-8 text-red-500" />
                  </div>
                </div>
              </div>

              {/* Grade Distribution */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">
                  Grade Distribution
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {[
                    "A+",
                    "A",
                    "A-",
                    "B+",
                    "B",
                    "B-",
                    "C+",
                    "C",
                    "C-",
                    "D",
                    "F",
                  ].map((grade) => {
                    const count = students.filter(
                      (s) => s.grade === grade
                    ).length;
                    const percentage = (count / students.length) * 100;

                    return (
                      <div key={grade} className="text-center">
                        <div className="text-2xl font-semibold text-gray-900">
                          {count}
                        </div>
                        <div className="text-sm text-gray-600">{grade}</div>
                        <div className="text-xs text-gray-500">
                          {percentage.toFixed(1)}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Performance Analysis */}
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">
                  Performance Analysis
                </h3>
                <div className="space-y-4">
                  {students.map((student) => (
                    <div
                      key={student.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="font-medium text-gray-900">
                            {student.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {student.rollNumber}
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-medium text-gray-900">
                            {student.totalMarks} marks
                          </div>
                          <div className="text-xs text-gray-500">
                            {student.percentage.toFixed(1)}%
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-3 py-1 text-sm rounded-full ${getGradeColor(
                            student.grade
                          )}`}
                        >
                          {student.grade}
                        </span>
                        <span className="text-sm text-gray-500">
                          Rank #{student.rank}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                {editingEntry ? "Edit Entry" : "Add New Entry"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Student
                  </label>
                  <select
                    value={formData.studentId}
                    onChange={(e) =>
                      setFormData({ ...formData, studentId: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select Student</option>
                    {students.map((student) => (
                      <option key={student.id} value={student.id}>
                        {student.name} ({student.rollNumber})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Exam
                  </label>
                  <select
                    value={formData.examId}
                    onChange={(e) =>
                      setFormData({ ...formData, examId: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select Exam</option>
                    {exams.map((exam) => (
                      <option key={exam.id} value={exam.id}>
                        {exam.name} ({exam.subject})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Marks
                    </label>
                    <input
                      type="number"
                      value={formData.marks}
                      onChange={(e) =>
                        setFormData({ ...formData, marks: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Marks
                    </label>
                    <input
                      type="number"
                      value={formData.maxMarks}
                      onChange={(e) =>
                        setFormData({ ...formData, maxMarks: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Remarks
                  </label>
                  <textarea
                    value={formData.remarks}
                    onChange={(e) =>
                      setFormData({ ...formData, remarks: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingEntry(null);
                      setFormData({
                        studentId: "",
                        examId: "",
                        marks: "",
                        maxMarks: "",
                        remarks: "",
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
                    {editingEntry ? "Update" : "Add"} Entry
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

export default FacultyGradebook;
