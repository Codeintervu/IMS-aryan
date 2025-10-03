import React, { useState } from "react";
import {
  FolderPlus,
  Upload,
  FileText,
  Video,
  Image,
  Link,
  Download,
  Edit,
  Trash2,
  Search,
  Filter,
  Calendar,
  User,
  Clock,
  Eye,
  Star,
  Plus,
  Folder,
  File,
  BookOpen,
  Users,
  Award,
  AlertCircle,
} from "lucide-react";

interface StudyMaterial {
  id: string;
  title: string;
  description: string;
  type: "document" | "video" | "audio" | "link" | "image" | "presentation";
  subject: string;
  batch: string;
  section: string;
  folder: string;
  fileUrl?: string;
  fileSize?: string;
  uploadedBy: string;
  uploadedAt: string;
  downloadCount: number;
  tags: string[];
  isPublic: boolean;
  accessLevel: "public" | "class" | "private";
}

interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  batch: string;
  section: string;
  maxMarks: number;
  dueDate: string;
  instructions: string;
  referenceMaterials: string[];
  createdBy: string;
  createdAt: string;
  status: "draft" | "published" | "closed";
  submissions: AssignmentSubmission[];
}

interface AssignmentSubmission {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  submittedAt: string;
  fileUrl: string;
  fileName: string;
  fileSize: string;
  marks?: number;
  feedback?: string;
  status: "submitted" | "graded" | "late";
}

const FacultyStudyMaterials: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "materials" | "assignments" | "submissions"
  >("materials");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterSubject, setFilterSubject] = useState<string>("all");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState<string>("all");

  const [studyMaterials, setStudyMaterials] = useState<StudyMaterial[]>([
    {
      id: "1",
      title: "Data Structures - Binary Trees",
      description:
        "Comprehensive notes on binary tree operations, traversals, and implementations.",
      type: "document",
      subject: "Data Structures",
      batch: "BTech CSE 2024",
      section: "Section A",
      folder: "Lecture Notes",
      fileUrl: "/materials/binary_trees.pdf",
      fileSize: "2.5 MB",
      uploadedBy: "Dr. Sarah Johnson",
      uploadedAt: "2024-01-10T10:00:00Z",
      downloadCount: 45,
      tags: ["trees", "algorithms", "data-structures"],
      isPublic: true,
      accessLevel: "class",
    },
    {
      id: "2",
      title: "Algorithm Analysis - Time Complexity",
      description:
        "Video lecture covering Big O notation, time complexity analysis, and examples.",
      type: "video",
      subject: "Algorithms",
      batch: "BTech CSE 2024",
      section: "Section A",
      folder: "Video Lectures",
      fileUrl: "/materials/time_complexity.mp4",
      fileSize: "125 MB",
      uploadedBy: "Prof. Michael Chen",
      uploadedAt: "2024-01-08T14:30:00Z",
      downloadCount: 38,
      tags: ["complexity", "algorithms", "analysis"],
      isPublic: true,
      accessLevel: "class",
    },
    {
      id: "3",
      title: "Database Design Patterns",
      description:
        "Reference document for common database design patterns and best practices.",
      type: "document",
      subject: "Database Systems",
      batch: "BTech CSE 2024",
      section: "Section B",
      folder: "Reference Materials",
      fileUrl: "/materials/db_patterns.pdf",
      fileSize: "1.8 MB",
      uploadedBy: "Dr. Emily Davis",
      uploadedAt: "2024-01-05T16:00:00Z",
      downloadCount: 52,
      tags: ["database", "design", "patterns"],
      isPublic: false,
      accessLevel: "private",
    },
  ]);

  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: "1",
      title: "Data Structures Assignment 2",
      description:
        "Implement binary search tree operations with time complexity analysis.",
      subject: "Data Structures",
      batch: "BTech CSE 2024",
      section: "Section A",
      maxMarks: 100,
      dueDate: "2024-02-15T23:59:00Z",
      instructions:
        "Submit your code with proper documentation and test cases.",
      referenceMaterials: ["binary_trees.pdf", "time_complexity.mp4"],
      createdBy: "Dr. Sarah Johnson",
      createdAt: "2024-01-15T10:00:00Z",
      status: "published",
      submissions: [],
    },
    {
      id: "2",
      title: "Database Design Project",
      description:
        "Design a complete database schema for an e-commerce system.",
      subject: "Database Systems",
      batch: "BTech CSE 2024",
      section: "Section B",
      maxMarks: 150,
      dueDate: "2024-02-20T23:59:00Z",
      instructions:
        "Create ER diagrams, normalization, and implementation details.",
      referenceMaterials: ["db_patterns.pdf"],
      createdBy: "Dr. Emily Davis",
      createdAt: "2024-01-18T14:00:00Z",
      status: "published",
      submissions: [],
    },
  ]);

  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>([
    {
      id: "1",
      studentId: "student_001",
      studentName: "John Doe",
      rollNumber: "CS2024001",
      submittedAt: "2024-02-14T15:30:00Z",
      fileUrl: "/submissions/john_doe_assignment2.zip",
      fileName: "assignment2_solution.zip",
      fileSize: "2.1 MB",
      marks: 85,
      feedback: "Good implementation with minor issues in edge cases.",
      status: "graded",
    },
    {
      id: "2",
      studentId: "student_002",
      studentName: "Jane Smith",
      rollNumber: "CS2024002",
      submittedAt: "2024-02-15T10:15:00Z",
      fileUrl: "/submissions/jane_smith_assignment2.zip",
      fileName: "assignment2_solution.zip",
      fileSize: "1.8 MB",
      status: "submitted",
    },
  ]);

  const folders = [
    "All",
    "Lecture Notes",
    "Video Lectures",
    "Reference Materials",
    "Assignments",
    "Exams",
  ];
  const subjects = [
    "All",
    "Data Structures",
    "Algorithms",
    "Database Systems",
    "Computer Networks",
    "Software Engineering",
  ];

  const filteredMaterials = studyMaterials.filter((material) => {
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || material.type === filterType;
    const matchesSubject =
      filterSubject === "all" || material.subject === filterSubject;
    const matchesFolder =
      selectedFolder === "all" || material.folder === selectedFolder;

    return matchesSearch && matchesType && matchesSubject && matchesFolder;
  });

  const getFileIcon = (type: string) => {
    switch (type) {
      case "document":
        return <FileText className="w-5 h-5 text-blue-500" />;
      case "video":
        return <Video className="w-5 h-5 text-red-500" />;
      case "audio":
        return <Video className="w-5 h-5 text-green-500" />;
      case "link":
        return <Link className="w-5 h-5 text-purple-500" />;
      case "image":
        return <Image className="w-5 h-5 text-orange-500" />;
      case "presentation":
        return <FileText className="w-5 h-5 text-yellow-500" />;
      default:
        return <File className="w-5 h-5 text-gray-500" />;
    }
  };

  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case "public":
        return "text-green-600 bg-green-100";
      case "class":
        return "text-blue-600 bg-blue-100";
      case "private":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "text-green-600 bg-green-100";
      case "draft":
        return "text-yellow-600 bg-yellow-100";
      case "closed":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getSubmissionStatusColor = (status: string) => {
    switch (status) {
      case "graded":
        return "text-green-600 bg-green-100";
      case "submitted":
        return "text-blue-600 bg-blue-100";
      case "late":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">
            Study Materials & Assignments
          </h1>
          <p className="text-gray-600">
            Manage learning resources, create assignments, and track submissions
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowUploadModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"
          >
            <Upload className="w-4 h-4" />
            Upload Material
          </button>
          <button
            onClick={() => setShowAssignmentModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Create Assignment
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("materials")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "materials"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Study Materials
            </button>
            <button
              onClick={() => setActiveTab("assignments")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "assignments"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <FileText className="w-4 h-4" />
              Assignments
            </button>
            <button
              onClick={() => setActiveTab("submissions")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "submissions"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Users className="w-4 h-4" />
              Submissions
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "materials" && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search materials..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="document">Documents</option>
                  <option value="video">Videos</option>
                  <option value="audio">Audio</option>
                  <option value="link">Links</option>
                  <option value="image">Images</option>
                  <option value="presentation">Presentations</option>
                </select>
                <select
                  value={filterSubject}
                  onChange={(e) => setFilterSubject(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {subjects.map((subject) => (
                    <option
                      key={subject}
                      value={subject === "All" ? "all" : subject}
                    >
                      {subject}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedFolder}
                  onChange={(e) => setSelectedFolder(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {folders.map((folder) => (
                    <option
                      key={folder}
                      value={folder === "All" ? "all" : folder}
                    >
                      {folder}
                    </option>
                  ))}
                </select>
              </div>

              {/* Materials Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMaterials.map((material) => (
                  <div
                    key={material.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {getFileIcon(material.type)}
                        <span className="text-sm text-gray-500 capitalize">
                          {material.type}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <button className="p-1 text-blue-600 hover:text-blue-800">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-red-600 hover:text-red-800">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {material.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {material.description}
                    </p>

                    <div className="space-y-2 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Subject:</span>
                        <span>{material.subject}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Batch:</span>
                        <span>
                          {material.batch} - {material.section}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Folder:</span>
                        <span>{material.folder}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">Downloads:</span>
                        <span>{material.downloadCount}</span>
                      </div>
                      {material.fileSize && (
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Size:</span>
                          <span>{material.fileSize}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${getAccessLevelColor(
                          material.accessLevel
                        )}`}
                      >
                        {material.accessLevel}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(material.uploadedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md text-sm hover:bg-blue-700 flex items-center justify-center gap-2">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                      <button className="px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>

                    {material.tags.length > 0 && (
                      <div className="mt-4">
                        <div className="flex flex-wrap gap-1">
                          {material.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "assignments" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Assignment Management</h3>
                <div className="flex gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Subjects</option>
                    <option>Data Structures</option>
                    <option>Algorithms</option>
                    <option>Database Systems</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Status</option>
                    <option>Published</option>
                    <option>Draft</option>
                    <option>Closed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {assignment.title}
                          </h3>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                              assignment.status
                            )}`}
                          >
                            {assignment.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">
                          {assignment.description}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {assignment.batch} - {assignment.section}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            Due:{" "}
                            {new Date(assignment.dueDate).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Award className="w-4 h-4" />
                            Max: {assignment.maxMarks} marks
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {assignment.submissions.length} submissions
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {assignment.referenceMaterials.length > 0 && (
                      <div className="border-t pt-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">
                          Reference Materials:
                        </h4>
                        <div className="flex gap-2">
                          {assignment.referenceMaterials.map(
                            (material, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded"
                              >
                                {material}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "submissions" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Student Submissions</h3>
                <div className="flex gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Assignments</option>
                    <option>Data Structures Assignment 2</option>
                    <option>Database Design Project</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Status</option>
                    <option>Graded</option>
                    <option>Submitted</option>
                    <option>Late</option>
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
                          Assignment
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Submitted
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          File
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Marks
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {submissions.map((submission) => (
                        <tr key={submission.id} className="hover:bg-gray-50">
                          <td className="px-4 py-4">
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {submission.studentName}
                              </div>
                              <div className="text-sm text-gray-500">
                                {submission.rollNumber}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            Data Structures Assignment 2
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {new Date(
                              submission.submittedAt
                            ).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-blue-500" />
                              <div>
                                <div className="text-sm text-gray-900">
                                  {submission.fileName}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {submission.fileSize}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${getSubmissionStatusColor(
                                submission.status
                              )}`}
                            >
                              {submission.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-900">
                            {submission.marks
                              ? `${submission.marks}/100`
                              : "Not graded"}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex gap-2">
                              <button className="text-blue-600 hover:text-blue-800 text-sm">
                                Grade
                              </button>
                              <button className="text-green-600 hover:text-green-800 text-sm">
                                <Download className="w-4 h-4" />
                              </button>
                            </div>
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

export default FacultyStudyMaterials;
