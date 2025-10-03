import React, { useState } from "react";
import {
  Bell,
  Plus,
  Edit,
  Trash2,
  Search,
  Calendar,
  User,
  XCircle,
  Eye,
  Download,
  Upload,
  Send,
  Clock,
  FileText,
  Image,
  Link,
} from "lucide-react";

interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: "high" | "medium" | "low";
  type: "general" | "exam" | "assignment" | "event" | "reminder";
  targetAudience:
    | "all"
    | "specific_batch"
    | "specific_section"
    | "specific_students";
  targetDetails?: string[];
  author: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  status: "draft" | "published" | "archived";
  attachments?: string[];
  readBy: string[];
  totalRecipients: number;
}

interface StudyMaterial {
  id: string;
  title: string;
  description: string;
  type: "document" | "video" | "audio" | "link" | "image";
  subject: string;
  batch: string;
  section: string;
  fileUrl?: string;
  fileSize?: string;
  uploadedBy: string;
  uploadedAt: string;
  downloadCount: number;
  tags: string[];
}

const FacultyAnnouncements: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"announcements" | "materials">(
    "announcements"
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] =
    useState<Announcement | null>(null);

  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: "1",
      title: "Mid-Term Examination Schedule",
      content:
        "The mid-term examination schedule has been published. Please review the attached document for detailed information about dates, timings, and examination centers.",
      priority: "high",
      type: "exam",
      targetAudience: "all",
      author: "Dr. Sarah Johnson",
      authorId: "faculty_001",
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-01-15T10:00:00Z",
      status: "published",
      attachments: ["exam_schedule.pdf"],
      readBy: ["student_001", "student_002", "student_003"],
      totalRecipients: 150,
    },
    {
      id: "2",
      title: "Assignment Submission Deadline",
      content:
        "Reminder: The deadline for Data Structures Assignment 2 is tomorrow at 11:59 PM. Late submissions will not be accepted.",
      priority: "medium",
      type: "assignment",
      targetAudience: "specific_batch",
      targetDetails: ["BTech CSE 2024"],
      author: "Prof. Michael Chen",
      authorId: "faculty_002",
      createdAt: "2024-01-14T14:30:00Z",
      updatedAt: "2024-01-14T14:30:00Z",
      status: "published",
      readBy: ["student_001", "student_004", "student_005"],
      totalRecipients: 30,
    },
    {
      id: "3",
      title: "Faculty Meeting Reminder",
      content:
        "Monthly faculty meeting scheduled for Friday at 3:00 PM in the conference room. Please bring your laptops for the presentation.",
      priority: "low",
      type: "reminder",
      targetAudience: "all",
      author: "Dean's Office",
      authorId: "admin_001",
      createdAt: "2024-01-13T09:00:00Z",
      updatedAt: "2024-01-13T09:00:00Z",
      status: "published",
      readBy: ["faculty_001", "faculty_002", "faculty_003"],
      totalRecipients: 25,
    },
  ]);

  const [studyMaterials] = useState<StudyMaterial[]>([
    {
      id: "1",
      title: "Data Structures - Binary Trees",
      description:
        "Comprehensive notes on binary tree operations, traversals, and implementations.",
      type: "document",
      subject: "Data Structures",
      batch: "BTech CSE 2024",
      section: "Section A",
      fileUrl: "/materials/binary_trees.pdf",
      fileSize: "2.5 MB",
      uploadedBy: "Dr. Sarah Johnson",
      uploadedAt: "2024-01-10T10:00:00Z",
      downloadCount: 45,
      tags: ["trees", "algorithms", "data-structures"],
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
      fileUrl: "/materials/time_complexity.mp4",
      fileSize: "125 MB",
      uploadedBy: "Prof. Michael Chen",
      uploadedAt: "2024-01-08T14:30:00Z",
      downloadCount: 38,
      tags: ["complexity", "algorithms", "analysis"],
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
      fileUrl: "/materials/db_patterns.pdf",
      fileSize: "1.8 MB",
      uploadedBy: "Dr. Emily Davis",
      uploadedAt: "2024-01-05T16:00:00Z",
      downloadCount: 52,
      tags: ["database", "design", "patterns"],
    },
  ]);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    priority: "medium" as "high" | "medium" | "low",
    type: "general" as "general" | "exam" | "assignment" | "event" | "reminder",
    targetAudience: "all" as
      | "all"
      | "specific_batch"
      | "specific_section"
      | "specific_students",
    targetDetails: [] as string[],
    attachments: [] as string[],
  });

  const filteredAnnouncements = announcements.filter((announcement) => {
    const matchesSearch =
      announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPriority =
      filterPriority === "all" || announcement.priority === filterPriority;
    const matchesType =
      filterType === "all" || announcement.type === filterType;

    return matchesSearch && matchesPriority && matchesType;
  });

  const filteredMaterials = studyMaterials.filter((material) => {
    const matchesSearch =
      material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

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

  const getTypeColor = (type: string) => {
    switch (type) {
      case "exam":
        return "text-red-600 bg-red-100";
      case "assignment":
        return "text-blue-600 bg-blue-100";
      case "event":
        return "text-green-600 bg-green-100";
      case "reminder":
        return "text-yellow-600 bg-yellow-100";
      case "general":
        return "text-gray-600 bg-gray-100";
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
      case "archived":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getMaterialTypeIcon = (type: string) => {
    switch (type) {
      case "document":
        return <FileText className="w-5 h-5 text-blue-500" />;
      case "video":
        return <Image className="w-5 h-5 text-red-500" />;
      case "audio":
        return <Image className="w-5 h-5 text-green-500" />;
      case "link":
        return <Link className="w-5 h-5 text-purple-500" />;
      case "image":
        return <Image className="w-5 h-5 text-orange-500" />;
      default:
        return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.content) {
      alert("Please fill in all required fields");
      return;
    }

    const newAnnouncement: Announcement = {
      id: Date.now().toString(),
      title: formData.title,
      content: formData.content,
      priority: formData.priority,
      type: formData.type,
      targetAudience: formData.targetAudience,
      targetDetails: formData.targetDetails,
      author: "Dr. Sarah Johnson", // Current user
      authorId: "faculty_001",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: "published",
      attachments: formData.attachments,
      readBy: [],
      totalRecipients: 150, // Mock data
    };

    if (editingAnnouncement) {
      setAnnouncements((prev) =>
        prev.map((announcement) =>
          announcement.id === editingAnnouncement.id
            ? {
                ...announcement,
                ...newAnnouncement,
                updatedAt: new Date().toISOString(),
              }
            : announcement
        )
      );
    } else {
      setAnnouncements((prev) => [newAnnouncement, ...prev]);
    }

    // Reset form
    setFormData({
      title: "",
      content: "",
      priority: "medium",
      type: "general",
      targetAudience: "all",
      targetDetails: [],
      attachments: [],
    });
    setShowForm(false);
    setEditingAnnouncement(null);

    alert(
      editingAnnouncement
        ? "Announcement updated successfully!"
        : "Announcement created successfully!"
    );
  };

  const handleEdit = (announcement: Announcement) => {
    setEditingAnnouncement(announcement);
    setFormData({
      title: announcement.title,
      content: announcement.content,
      priority: announcement.priority,
      type: announcement.type,
      targetAudience: announcement.targetAudience,
      targetDetails: announcement.targetDetails || [],
      attachments: announcement.attachments || [],
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      setAnnouncements((prev) =>
        prev.filter((announcement) => announcement.id !== id)
      );
      alert("Announcement deleted successfully!");
    }
  };

  const handleArchive = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((announcement) =>
        announcement.id === id
          ? { ...announcement, status: "archived" as const }
          : announcement
      )
    );
    alert("Announcement archived successfully!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">
            Announcements & Study Materials
          </h1>
          <p className="text-gray-600">
            Create announcements and manage study materials for your students
          </p>
        </div>
        <div className="flex gap-2">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <Upload className="w-4 h-4" />
            Import
          </button>
          <button
            onClick={() => setShowForm(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700"
          >
            <Plus className="w-4 h-4" />
            New Announcement
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("announcements")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "announcements"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Bell className="w-4 h-4" />
              Announcements
            </button>
            <button
              onClick={() => setActiveTab("materials")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "materials"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <FileText className="w-4 h-4" />
              Study Materials
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "announcements" && (
            <div className="space-y-6">
              {/* Search and Filter */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search announcements..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="general">General</option>
                  <option value="exam">Exam</option>
                  <option value="assignment">Assignment</option>
                  <option value="event">Event</option>
                  <option value="reminder">Reminder</option>
                </select>
              </div>

              {/* Announcements List */}
              <div className="space-y-4">
                {filteredAnnouncements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {announcement.title}
                          </h3>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(
                              announcement.priority
                            )}`}
                          >
                            {announcement.priority.toUpperCase()}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getTypeColor(
                              announcement.type
                            )}`}
                          >
                            {announcement.type.toUpperCase()}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                              announcement.status
                            )}`}
                          >
                            {announcement.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">
                          {announcement.content}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {announcement.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(
                              announcement.createdAt
                            ).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {announcement.readBy.length}/
                            {announcement.totalRecipients} read
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => handleEdit(announcement)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleArchive(announcement.id)}
                          className="p-2 text-yellow-600 hover:text-yellow-800 hover:bg-yellow-50 rounded"
                        >
                          <Clock className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(announcement.id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {announcement.attachments &&
                      announcement.attachments.length > 0 && (
                        <div className="border-t pt-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">
                            Attachments:
                          </h4>
                          <div className="flex gap-2">
                            {announcement.attachments.map(
                              (attachment, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded"
                                >
                                  {attachment}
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

          {activeTab === "materials" && (
            <div className="space-y-6">
              {/* Search */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search study materials..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700">
                  <Plus className="w-4 h-4" />
                  Upload Material
                </button>
              </div>

              {/* Study Materials List */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMaterials.map((material) => (
                  <div
                    key={material.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {getMaterialTypeIcon(material.type)}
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

                    <div className="space-y-2 text-sm text-gray-500">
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
                        <span className="font-medium">Uploaded by:</span>
                        <span>{material.uploadedBy}</span>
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

                    <div className="mt-4 flex gap-2">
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
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">
                  {editingAnnouncement
                    ? "Edit Announcement"
                    : "Create New Announcement"}
                </h2>
                <button
                  onClick={() => {
                    setShowForm(false);
                    setEditingAnnouncement(null);
                    setFormData({
                      title: "",
                      content: "",
                      priority: "medium",
                      type: "general",
                      targetAudience: "all",
                      targetDetails: [],
                      attachments: [],
                    });
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content *
                  </label>
                  <textarea
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <select
                      value={formData.priority}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          priority: e.target.value as any,
                        })
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          type: e.target.value as any,
                        })
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="general">General</option>
                      <option value="exam">Exam</option>
                      <option value="assignment">Assignment</option>
                      <option value="event">Event</option>
                      <option value="reminder">Reminder</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Audience
                  </label>
                  <select
                    value={formData.targetAudience}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        targetAudience: e.target.value as any,
                      })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Students</option>
                    <option value="specific_batch">Specific Batch</option>
                    <option value="specific_section">Specific Section</option>
                    <option value="specific_students">Specific Students</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingAnnouncement(null);
                      setFormData({
                        title: "",
                        content: "",
                        priority: "medium",
                        type: "general",
                        targetAudience: "all",
                        targetDetails: [],
                        attachments: [],
                      });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {editingAnnouncement ? "Update" : "Publish"} Announcement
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

export default FacultyAnnouncements;
