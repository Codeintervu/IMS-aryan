import React, { useEffect, useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  BookOpen,
  Users,
  GraduationCap,
  Clock,
  Settings,
  FileText,
  UserCheck,
  Calendar,
  Award,
  ChevronDown,
  ChevronRight,
  Eye,
  Link,
  Users2,
  Building,
} from "lucide-react";

interface Program {
  _id: string;
  code: string;
  name: string;
  duration: number;
  totalSemesters: number;
  totalCredits: number;
  eligibilityCriteria: string;
  creditSystem: "CBCS" | "Fixed";
  department: string;
  status: "Active" | "Inactive";
  createdAt: string;
}

interface Subject {
  _id: string;
  code: string;
  name: string;
  type: "Core" | "Elective" | "Lab" | "Audit";
  credits: number;
  prerequisites: string[];
  syllabus: string;
  learningOutcomes: string[];
  referenceMaterials: string[];
  department: string;
}

interface Batch {
  _id: string;
  programId: string;
  programName: string;
  academicYear: string;
  sections: Section[];
  totalStudents: number;
  status: "Active" | "Graduated" | "Suspended";
}

interface Section {
  _id: string;
  name: string;
  capacity: number;
  currentStudents: number;
  faculty: string[];
}

interface CourseSubjectMapping {
  _id: string;
  programId: string;
  subjectId: string;
  semester: number;
  isCore: boolean;
  faculty: string[];
}

const CoursesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "programs" | "subjects" | "batches" | "mapping"
  >("programs");
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [expandedBatches, setExpandedBatches] = useState<Set<string>>(
    new Set()
  );
  const [, setLoading] = useState(false);
  const [, setShowForm] = useState(false);

  // Mock data
  const mockPrograms: Program[] = [
    {
      _id: "1",
      code: "BTECH",
      name: "Bachelor of Technology",
      duration: 4,
      totalSemesters: 8,
      totalCredits: 160,
      eligibilityCriteria:
        "10+2 with Physics, Chemistry, Mathematics (PCM) with minimum 60%",
      creditSystem: "CBCS",
      department: "CSE",
      status: "Active",
      createdAt: "2024-01-01",
    },
    {
      _id: "2",
      code: "MTECH",
      name: "Master of Technology",
      duration: 2,
      totalSemesters: 4,
      totalCredits: 80,
      eligibilityCriteria: "B.Tech/B.E. in relevant field with minimum 60%",
      creditSystem: "CBCS",
      department: "CSE",
      status: "Active",
      createdAt: "2024-01-01",
    },
    {
      _id: "3",
      code: "MBA",
      name: "Master of Business Administration",
      duration: 2,
      totalSemesters: 4,
      totalCredits: 100,
      eligibilityCriteria: "Bachelor's degree with minimum 50%",
      creditSystem: "Fixed",
      department: "MBA",
      status: "Active",
      createdAt: "2024-01-01",
    },
  ];

  const mockSubjects: Subject[] = [
    {
      _id: "1",
      code: "CS101",
      name: "Introduction to Programming",
      type: "Core",
      credits: 4,
      prerequisites: [],
      syllabus:
        "Programming fundamentals, data types, control structures, functions",
      learningOutcomes: [
        "Understand programming concepts",
        "Write basic programs",
        "Debug code",
      ],
      referenceMaterials: ["Programming in C by Kernighan", "Online tutorials"],
      department: "CSE",
    },
    {
      _id: "2",
      code: "CS102",
      name: "Data Structures",
      type: "Core",
      credits: 4,
      prerequisites: ["CS101"],
      syllabus: "Arrays, linked lists, stacks, queues, trees, graphs",
      learningOutcomes: [
        "Implement data structures",
        "Analyze algorithms",
        "Solve problems",
      ],
      referenceMaterials: [
        "Data Structures by Weiss",
        "Algorithm Design Manual",
      ],
      department: "CSE",
    },
    {
      _id: "3",
      code: "CS201",
      name: "Machine Learning",
      type: "Elective",
      credits: 3,
      prerequisites: ["CS102", "MA101"],
      syllabus: "Supervised learning, unsupervised learning, neural networks",
      learningOutcomes: [
        "Apply ML algorithms",
        "Build models",
        "Evaluate performance",
      ],
      referenceMaterials: [
        "Pattern Recognition by Bishop",
        "ML Course by Andrew Ng",
      ],
      department: "CSE",
    },
  ];

  const mockBatches: Batch[] = [
    {
      _id: "1",
      programId: "1",
      programName: "Bachelor of Technology",
      academicYear: "2024-2028",
      sections: [
        {
          _id: "1",
          name: "Section A",
          capacity: 60,
          currentStudents: 58,
          faculty: ["Dr. John Smith", "Prof. Jane Doe"],
        },
        {
          _id: "2",
          name: "Section B",
          capacity: 60,
          currentStudents: 55,
          faculty: ["Dr. Mike Johnson", "Prof. Sarah Wilson"],
        },
      ],
      totalStudents: 113,
      status: "Active",
    },
    {
      _id: "2",
      programId: "2",
      programName: "Master of Technology",
      academicYear: "2024-2026",
      sections: [
        {
          _id: "3",
          name: "Section A",
          capacity: 30,
          currentStudents: 28,
          faculty: ["Dr. David Brown"],
        },
      ],
      totalStudents: 28,
      status: "Active",
    },
  ];

  const mockMappings: CourseSubjectMapping[] = [
    {
      _id: "1",
      programId: "1",
      subjectId: "1",
      semester: 1,
      isCore: true,
      faculty: ["Dr. John Smith"],
    },
    {
      _id: "2",
      programId: "1",
      subjectId: "2",
      semester: 2,
      isCore: true,
      faculty: ["Prof. Jane Doe"],
    },
    {
      _id: "3",
      programId: "1",
      subjectId: "3",
      semester: 6,
      isCore: false,
      faculty: ["Dr. Mike Johnson"],
    },
  ];

  const departments = ["CSE", "ECE", "EE", "Civil", "Mechanical", "MBA", "MCA"];

  useEffect(() => {
    loadData();
  }, [activeTab, search, deptFilter]);

  function loadData() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }

  function toggleBatchExpansion(batchId: string) {
    const newExpanded = new Set(expandedBatches);
    if (newExpanded.has(batchId)) {
      newExpanded.delete(batchId);
    } else {
      newExpanded.add(batchId);
    }
    setExpandedBatches(newExpanded);
  }

  const filteredPrograms = mockPrograms.filter(
    (p) =>
      (!search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.code.toLowerCase().includes(search.toLowerCase())) &&
      (!deptFilter || p.department === deptFilter)
  );

  const filteredSubjects = mockSubjects.filter(
    (s) =>
      (!search ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.code.toLowerCase().includes(search.toLowerCase())) &&
      (!deptFilter || s.department === deptFilter)
  );

  const filteredBatches = mockBatches.filter(
    (b) =>
      (!search ||
        b.programName.toLowerCase().includes(search.toLowerCase()) ||
        b.academicYear.includes(search)) &&
      (!deptFilter ||
        b.programName.toLowerCase().includes(deptFilter.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Course & Batch Management</h1>
          <p className="text-gray-600">
            Comprehensive academic program management system
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {[
              { id: "programs", label: "Programs", icon: GraduationCap },
              { id: "subjects", label: "Subjects", icon: BookOpen },
              { id: "batches", label: "Batches", icon: Users },
              { id: "mapping", label: "Course Mapping", icon: Link },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                setSearch("");
                setDeptFilter("");
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === "programs" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">Total Programs</p>
                      <p className="text-3xl font-bold">
                        {mockPrograms.length}
                      </p>
                    </div>
                    <GraduationCap className="w-8 h-8 text-blue-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">Active Programs</p>
                      <p className="text-3xl font-bold">
                        {
                          mockPrograms.filter((p) => p.status === "Active")
                            .length
                        }
                      </p>
                    </div>
                    <Award className="w-8 h-8 text-green-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100">Total Credits</p>
                      <p className="text-3xl font-bold">
                        {mockPrograms.reduce(
                          (sum, p) => sum + p.totalCredits,
                          0
                        )}
                      </p>
                    </div>
                    <BookOpen className="w-8 h-8 text-purple-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100">CBCS Programs</p>
                      <p className="text-3xl font-bold">
                        {
                          mockPrograms.filter((p) => p.creditSystem === "CBCS")
                            .length
                        }
                      </p>
                    </div>
                    <Settings className="w-8 h-8 text-orange-200" />
                  </div>
                </div>
              </div>

              {/* Programs List */}
              <div className="space-y-4">
                {filteredPrograms.map((program) => (
                  <div
                    key={program._id}
                    className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {program.name}
                          </h3>
                          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                            {program.code}
                          </span>
                          <span
                            className={`text-xs font-medium px-2 py-1 rounded-full ${
                              program.status === "Active"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {program.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{program.duration} years</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{program.totalSemesters} semesters</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4" />
                            <span>{program.totalCredits} credits</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="w-4 h-4" />
                            <span>{program.department}</span>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600 mb-3">
                          <p>
                            <strong>Eligibility:</strong>{" "}
                            {program.eligibilityCriteria}
                          </p>
                          <p>
                            <strong>Credit System:</strong>{" "}
                            {program.creditSystem}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-900 p-2">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900 p-2">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900 p-2">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "subjects" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-indigo-100">Total Subjects</p>
                      <p className="text-3xl font-bold">
                        {mockSubjects.length}
                      </p>
                    </div>
                    <BookOpen className="w-8 h-8 text-indigo-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-pink-500 to-pink-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-pink-100">Core Subjects</p>
                      <p className="text-3xl font-bold">
                        {mockSubjects.filter((s) => s.type === "Core").length}
                      </p>
                    </div>
                    <FileText className="w-8 h-8 text-pink-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-teal-100">Elective Subjects</p>
                      <p className="text-3xl font-bold">
                        {
                          mockSubjects.filter((s) => s.type === "Elective")
                            .length
                        }
                      </p>
                    </div>
                    <Settings className="w-8 h-8 text-teal-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-cyan-100">Lab Subjects</p>
                      <p className="text-3xl font-bold">
                        {mockSubjects.filter((s) => s.type === "Lab").length}
                      </p>
                    </div>
                    <UserCheck className="w-8 h-8 text-cyan-200" />
                  </div>
                </div>
              </div>

              {/* Subjects List */}
              <div className="space-y-4">
                {filteredSubjects.map((subject) => (
                  <div
                    key={subject._id}
                    className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {subject.name}
                          </h3>
                          <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2 py-1 rounded-full">
                            {subject.code}
                          </span>
                          <span
                            className={`text-xs font-medium px-2 py-1 rounded-full ${
                              subject.type === "Core"
                                ? "bg-red-100 text-red-800"
                                : subject.type === "Elective"
                                ? "bg-blue-100 text-blue-800"
                                : subject.type === "Lab"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {subject.type}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                          <div className="flex items-center gap-2">
                            <Award className="w-4 h-4" />
                            <span>{subject.credits} credits</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="w-4 h-4" />
                            <span>{subject.department}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Link className="w-4 h-4" />
                            <span>
                              {subject.prerequisites.length} prerequisites
                            </span>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600 mb-3">
                          <p>
                            <strong>Syllabus:</strong> {subject.syllabus}
                          </p>
                          <p>
                            <strong>Learning Outcomes:</strong>{" "}
                            {subject.learningOutcomes.join(", ")}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-900 p-2">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900 p-2">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900 p-2">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "batches" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-r from-violet-500 to-violet-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-violet-100">Total Batches</p>
                      <p className="text-3xl font-bold">{mockBatches.length}</p>
                    </div>
                    <Users className="w-8 h-8 text-violet-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-emerald-100">Total Students</p>
                      <p className="text-3xl font-bold">
                        {mockBatches.reduce(
                          (sum, b) => sum + b.totalStudents,
                          0
                        )}
                      </p>
                    </div>
                    <Users2 className="w-8 h-8 text-emerald-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-rose-500 to-rose-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-rose-100">Active Batches</p>
                      <p className="text-3xl font-bold">
                        {
                          mockBatches.filter((b) => b.status === "Active")
                            .length
                        }
                      </p>
                    </div>
                    <Award className="w-8 h-8 text-rose-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-amber-100">Total Sections</p>
                      <p className="text-3xl font-bold">
                        {mockBatches.reduce(
                          (sum, b) => sum + b.sections.length,
                          0
                        )}
                      </p>
                    </div>
                    <Building className="w-8 h-8 text-amber-200" />
                  </div>
                </div>
              </div>

              {/* Batches List */}
              <div className="space-y-4">
                {filteredBatches.map((batch) => (
                  <div
                    key={batch._id}
                    className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {batch.programName}
                            </h3>
                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                              {batch.academicYear}
                            </span>
                            <span
                              className={`text-xs font-medium px-2 py-1 rounded-full ${
                                batch.status === "Active"
                                  ? "bg-green-100 text-green-800"
                                  : batch.status === "Graduated"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {batch.status}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4" />
                              <span>{batch.totalStudents} students</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Building className="w-4 h-4" />
                              <span>{batch.sections.length} sections</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>Academic Year</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => toggleBatchExpansion(batch._id)}
                            className="text-gray-600 hover:text-gray-900 p-2"
                          >
                            {expandedBatches.has(batch._id) ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </button>
                          <button className="text-blue-600 hover:text-blue-900 p-2">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-900 p-2">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900 p-2">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Expanded Sections */}
                    {expandedBatches.has(batch._id) && (
                      <div className="border-t border-gray-200 bg-gray-50 p-6">
                        <h4 className="text-md font-semibold text-gray-900 mb-4">
                          Sections
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {batch.sections.map((section) => (
                            <div
                              key={section._id}
                              className="bg-white border border-gray-200 rounded-lg p-4"
                            >
                              <div className="flex justify-between items-start mb-2">
                                <h5 className="font-medium text-gray-900">
                                  {section.name}
                                </h5>
                                <span className="text-sm text-gray-500">
                                  {section.currentStudents}/{section.capacity}
                                </span>
                              </div>
                              <div className="text-sm text-gray-600 mb-2">
                                <p>
                                  <strong>Faculty:</strong>{" "}
                                  {section.faculty.join(", ")}
                                </p>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{
                                    width: `${
                                      (section.currentStudents /
                                        section.capacity) *
                                      100
                                    }%`,
                                  }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "mapping" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-r from-slate-500 to-slate-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-100">Total Mappings</p>
                      <p className="text-3xl font-bold">
                        {mockMappings.length}
                      </p>
                    </div>
                    <Link className="w-8 h-8 text-slate-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-100">Core Mappings</p>
                      <p className="text-3xl font-bold">
                        {mockMappings.filter((m) => m.isCore).length}
                      </p>
                    </div>
                    <FileText className="w-8 h-8 text-red-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100">Elective Mappings</p>
                      <p className="text-3xl font-bold">
                        {mockMappings.filter((m) => !m.isCore).length}
                      </p>
                    </div>
                    <Settings className="w-8 h-8 text-blue-200" />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100">Faculty Assigned</p>
                      <p className="text-3xl font-bold">
                        {mockMappings.reduce(
                          (sum, m) => sum + m.faculty.length,
                          0
                        )}
                      </p>
                    </div>
                    <UserCheck className="w-8 h-8 text-green-200" />
                  </div>
                </div>
              </div>

              {/* Mappings List */}
              <div className="space-y-4">
                {mockMappings.map((mapping) => {
                  const program = mockPrograms.find(
                    (p) => p._id === mapping.programId
                  );
                  const subject = mockSubjects.find(
                    (s) => s._id === mapping.subjectId
                  );

                  return (
                    <div
                      key={mapping._id}
                      className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {program?.name} - {subject?.name}
                            </h3>
                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                              Semester {mapping.semester}
                            </span>
                            <span
                              className={`text-xs font-medium px-2 py-1 rounded-full ${
                                mapping.isCore
                                  ? "bg-red-100 text-red-800"
                                  : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {mapping.isCore ? "Core" : "Elective"}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-2">
                              <GraduationCap className="w-4 h-4" />
                              <span>{program?.code}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <BookOpen className="w-4 h-4" />
                              <span>{subject?.code}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <UserCheck className="w-4 h-4" />
                              <span>{mapping.faculty.length} faculty</span>
                            </div>
                          </div>
                          <div className="text-sm text-gray-600">
                            <p>
                              <strong>Faculty:</strong>{" "}
                              {mapping.faculty.join(", ")}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="text-blue-600 hover:text-blue-900 p-2">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-900 p-2">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900 p-2">
                            <Trash2 className="w-4 h-4" />
                          </button>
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

export default CoursesPage;
