import React, { useState } from "react";
import {
  MessageSquare,
  Send,
  Users,
  Bell,
  Calendar,
  Clock,
  User,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  Video,
  MapPin,
  Star,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface Message {
  id: string;
  type: "student" | "parent" | "broadcast";
  recipientId: string;
  recipientName: string;
  recipientEmail: string;
  subject: string;
  content: string;
  sentAt: string;
  readAt?: string;
  status: "sent" | "delivered" | "read";
  priority: "low" | "medium" | "high";
  attachments?: string[];
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  targetAudience:
    | "all"
    | "specific_batch"
    | "specific_section"
    | "specific_students";
  targetDetails?: string[];
  priority: "low" | "medium" | "high";
  createdBy: string;
  createdAt: string;
  expiresAt?: string;
  status: "draft" | "published" | "archived";
  readBy: string[];
  totalRecipients: number;
}

interface PTMSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  isAvailable: boolean;
  bookedBy?: string;
  studentName?: string;
  parentName?: string;
  parentEmail?: string;
  parentPhone?: string;
  purpose?: string;
  status: "available" | "booked" | "completed" | "cancelled";
}

const FacultyCommunication: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "messages" | "announcements" | "ptm"
  >("messages");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showPTMModal, setShowPTMModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "student",
      recipientId: "student_001",
      recipientName: "John Doe",
      recipientEmail: "john.doe@student.edu",
      subject: "Assignment Submission Query",
      content:
        "Dear Dr. Johnson, I have a question about the Data Structures assignment. Can you please clarify the requirements for the binary tree implementation?",
      sentAt: "2024-01-15T10:30:00Z",
      readAt: "2024-01-15T11:00:00Z",
      status: "read",
      priority: "medium",
    },
    {
      id: "2",
      type: "parent",
      recipientId: "parent_001",
      recipientName: "Mrs. Jane Smith",
      recipientEmail: "jane.smith@email.com",
      subject: "Student Progress Update",
      content:
        "Dear Mrs. Smith, I wanted to update you on your daughter Sarah's progress in Data Structures. She has been performing exceptionally well and shows great understanding of the concepts.",
      sentAt: "2024-01-14T14:00:00Z",
      readAt: "2024-01-14T15:30:00Z",
      status: "read",
      priority: "high",
    },
    {
      id: "3",
      type: "broadcast",
      recipientId: "batch_cse_2024",
      recipientName: "BTech CSE 2024 - Section A",
      recipientEmail: "batch@institute.edu",
      subject: "Class Schedule Change",
      content:
        "Dear Students, Please note that tomorrow's Data Structures class has been rescheduled from 10:00 AM to 2:00 PM due to a faculty meeting. Please make necessary arrangements.",
      sentAt: "2024-01-13T16:00:00Z",
      status: "delivered",
      priority: "high",
    },
  ]);

  const [announcements, setAnnouncements] = useState<Announcement[]>([
    {
      id: "1",
      title: "Mid-Term Examination Schedule",
      content:
        "The mid-term examination schedule has been published. Please review the attached document for detailed information about dates, timings, and examination centers.",
      targetAudience: "all",
      priority: "high",
      createdBy: "Dr. Sarah Johnson",
      createdAt: "2024-01-15T10:00:00Z",
      expiresAt: "2024-02-15T23:59:00Z",
      status: "published",
      readBy: ["student_001", "student_002", "student_003"],
      totalRecipients: 150,
    },
    {
      id: "2",
      title: "Assignment Submission Deadline",
      content:
        "Reminder: The deadline for Data Structures Assignment 2 is tomorrow at 11:59 PM. Late submissions will not be accepted.",
      targetAudience: "specific_batch",
      targetDetails: ["BTech CSE 2024"],
      priority: "medium",
      createdBy: "Dr. Sarah Johnson",
      createdAt: "2024-01-14T14:30:00Z",
      status: "published",
      readBy: ["student_001", "student_004", "student_005"],
      totalRecipients: 30,
    },
  ]);

  const [ptmSlots, setPTMSlots] = useState<PTMSlot[]>([
    {
      id: "1",
      date: "2024-02-20",
      startTime: "10:00",
      endTime: "10:30",
      duration: 30,
      isAvailable: false,
      bookedBy: "parent_001",
      studentName: "Sarah Wilson",
      parentName: "Mrs. Emily Wilson",
      parentEmail: "emily.wilson@email.com",
      parentPhone: "+91 98765 43210",
      purpose: "Discuss academic progress and upcoming exams",
      status: "booked",
    },
    {
      id: "2",
      date: "2024-02-20",
      startTime: "10:30",
      endTime: "11:00",
      duration: 30,
      isAvailable: true,
      status: "available",
    },
    {
      id: "3",
      date: "2024-02-20",
      startTime: "11:00",
      endTime: "11:30",
      duration: 30,
      isAvailable: true,
      status: "available",
    },
    {
      id: "4",
      date: "2024-02-21",
      startTime: "14:00",
      endTime: "14:30",
      duration: 30,
      isAvailable: false,
      bookedBy: "parent_002",
      studentName: "Mike Johnson",
      parentName: "Mr. David Johnson",
      parentEmail: "david.johnson@email.com",
      parentPhone: "+91 98765 43211",
      purpose: "Concern about attendance and performance",
      status: "booked",
    },
  ]);

  const [formData, setFormData] = useState({
    messageType: "student" as "student" | "parent" | "broadcast",
    recipientId: "",
    subject: "",
    content: "",
    priority: "medium" as "low" | "medium" | "high",
  });

  const [announcementData, setAnnouncementData] = useState({
    title: "",
    content: "",
    targetAudience: "all" as
      | "all"
      | "specific_batch"
      | "specific_section"
      | "specific_students",
    targetDetails: [] as string[],
    priority: "medium" as "low" | "medium" | "high",
    expiresAt: "",
  });

  const filteredMessages = messages.filter((message) => {
    const matchesSearch =
      message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.recipientName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = filterType === "all" || message.type === filterType;

    return matchesSearch && matchesType;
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

  const getStatusColor = (status: string) => {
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

  const getPTMStatusColor = (status: string) => {
    switch (status) {
      case "booked":
        return "text-blue-600 bg-blue-100";
      case "available":
        return "text-green-600 bg-green-100";
      case "completed":
        return "text-gray-600 bg-gray-100";
      case "cancelled":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.subject || !formData.content) {
      alert("Please fill in all required fields");
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      type: formData.messageType,
      recipientId: formData.recipientId,
      recipientName: "Recipient Name", // Mock data
      recipientEmail: "recipient@email.com", // Mock data
      subject: formData.subject,
      content: formData.content,
      sentAt: new Date().toISOString(),
      status: "sent",
      priority: formData.priority,
    };

    setMessages((prev) => [newMessage, ...prev]);
    setShowMessageModal(false);
    setFormData({
      messageType: "student",
      recipientId: "",
      subject: "",
      content: "",
      priority: "medium",
    });

    alert("Message sent successfully!");
  };

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();

    if (!announcementData.title || !announcementData.content) {
      alert("Please fill in all required fields");
      return;
    }

    const newAnnouncement: Announcement = {
      id: Date.now().toString(),
      title: announcementData.title,
      content: announcementData.content,
      targetAudience: announcementData.targetAudience,
      targetDetails: announcementData.targetDetails,
      priority: announcementData.priority,
      createdBy: "Dr. Sarah Johnson",
      createdAt: new Date().toISOString(),
      expiresAt: announcementData.expiresAt || undefined,
      status: "published",
      readBy: [],
      totalRecipients: 150, // Mock data
    };

    setAnnouncements((prev) => [newAnnouncement, ...prev]);
    setShowAnnouncementModal(false);
    setAnnouncementData({
      title: "",
      content: "",
      targetAudience: "all",
      targetDetails: [],
      priority: "medium",
      expiresAt: "",
    });

    alert("Announcement created successfully!");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Communication Hub</h1>
          <p className="text-gray-600">
            Send messages, create announcements, and manage parent-teacher
            meetings
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowMessageModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
          >
            <Send className="w-4 h-4" />
            Send Message
          </button>
          <button
            onClick={() => setShowAnnouncementModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"
          >
            <Bell className="w-4 h-4" />
            Create Announcement
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab("messages")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "messages"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Messages
            </button>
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
              onClick={() => setActiveTab("ptm")}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === "ptm"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <Calendar className="w-4 h-4" />
              PTM Scheduler
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "messages" && (
            <div className="space-y-6">
              {/* Search and Filter */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search messages..."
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
                  <option value="all">All Messages</option>
                  <option value="student">To Students</option>
                  <option value="parent">To Parents</option>
                  <option value="broadcast">Broadcast</option>
                </select>
              </div>

              {/* Messages List */}
              <div className="space-y-4">
                {filteredMessages.map((message) => (
                  <div
                    key={message.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {message.subject}
                          </h3>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(
                              message.priority
                            )}`}
                          >
                            {message.priority.toUpperCase()}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                              message.status
                            )}`}
                          >
                            {message.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">{message.content}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            To: {message.recipientName}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {new Date(message.sentAt).toLocaleDateString()}
                          </span>
                          {message.readAt && (
                            <span className="flex items-center gap-1">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              Read:{" "}
                              {new Date(message.readAt).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "announcements" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Announcements</h3>
                <div className="flex gap-2">
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All Status</option>
                    <option>Published</option>
                    <option>Draft</option>
                    <option>Archived</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {announcements.map((announcement) => (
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
                          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                            {announcement.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">
                          {announcement.content}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {announcement.readBy.length}/
                            {announcement.totalRecipients} read
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {new Date(
                              announcement.createdAt
                            ).toLocaleDateString()}
                          </span>
                          {announcement.expiresAt && (
                            <span className="flex items-center gap-1">
                              <AlertCircle className="w-4 h-4" />
                              Expires:{" "}
                              {new Date(
                                announcement.expiresAt
                              ).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "ptm" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">
                  Parent-Teacher Meeting Scheduler
                </h3>
                <button
                  onClick={() => setShowPTMModal(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                >
                  <Plus className="w-4 h-4" />
                  Add Time Slots
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ptmSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-5 h-5 text-blue-500" />
                          <span className="font-medium">
                            {new Date(slot.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {slot.startTime} - {slot.endTime}
                          </span>
                        </div>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${getPTMStatusColor(
                            slot.status
                          )}`}
                        >
                          {slot.status.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {slot.status === "booked" && (
                      <div className="border-t pt-4">
                        <h4 className="font-medium text-gray-900 mb-2">
                          Meeting Details:
                        </h4>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>Student: {slot.studentName}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>Parent: {slot.parentName}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            <span>{slot.parentEmail}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            <span>{slot.parentPhone}</span>
                          </div>
                          {slot.purpose && (
                            <div className="mt-2">
                              <span className="font-medium">Purpose: </span>
                              <span>{slot.purpose}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex gap-2">
                      {slot.status === "available" && (
                        <button className="flex-1 bg-green-600 text-white px-3 py-2 rounded-md text-sm hover:bg-green-700">
                          Available
                        </button>
                      )}
                      {slot.status === "booked" && (
                        <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md text-sm hover:bg-blue-700">
                          View Details
                        </button>
                      )}
                      <button className="px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Send Message</h2>
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message Type
                  </label>
                  <select
                    value={formData.messageType}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        messageType: e.target.value as any,
                      })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="student">To Student</option>
                    <option value="parent">To Parent</option>
                    <option value="broadcast">Broadcast Message</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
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

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowMessageModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Announcement Modal */}
      {showAnnouncementModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Create Announcement</h2>
                <button
                  onClick={() => setShowAnnouncementModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleCreateAnnouncement} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={announcementData.title}
                    onChange={(e) =>
                      setAnnouncementData({
                        ...announcementData,
                        title: e.target.value,
                      })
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
                    value={announcementData.content}
                    onChange={(e) =>
                      setAnnouncementData({
                        ...announcementData,
                        content: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Audience
                    </label>
                    <select
                      value={announcementData.targetAudience}
                      onChange={(e) =>
                        setAnnouncementData({
                          ...announcementData,
                          targetAudience: e.target.value as any,
                        })
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Students</option>
                      <option value="specific_batch">Specific Batch</option>
                      <option value="specific_section">Specific Section</option>
                      <option value="specific_students">
                        Specific Students
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <select
                      value={announcementData.priority}
                      onChange={(e) =>
                        setAnnouncementData({
                          ...announcementData,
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
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date (Optional)
                  </label>
                  <input
                    type="datetime-local"
                    value={announcementData.expiresAt}
                    onChange={(e) =>
                      setAnnouncementData({
                        ...announcementData,
                        expiresAt: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAnnouncementModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center gap-2"
                  >
                    <Bell className="w-4 h-4" />
                    Create Announcement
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

export default FacultyCommunication;
