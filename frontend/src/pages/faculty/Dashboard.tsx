import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Users,
  BookOpen,
  Bell,
  AlertTriangle,
  CheckCircle,
  MessageSquare,
  FileText,
  Settings,
  BarChart3,
} from "lucide-react";

interface TodaySchedule {
  id: string;
  time: string;
  subject: string;
  batch: string;
  section: string;
  classroom: string;
  type: "Lecture" | "Lab" | "Tutorial";
  status: "upcoming" | "ongoing" | "completed";
}

interface Alert {
  id: string;
  type: "urgent" | "warning" | "info";
  title: string;
  message: string;
  timestamp: string;
  action?: string;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: "high" | "medium" | "low";
  timestamp: string;
  author: string;
}

interface QuickStats {
  totalStudents: number;
  classesToday: number;
  pendingAttendance: number;
  unreadMessages: number;
  upcomingDeadlines: number;
}

const FacultyDashboard: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [quickStats] = useState<QuickStats>({
    totalStudents: 245,
    classesToday: 4,
    pendingAttendance: 2,
    unreadMessages: 3,
    upcomingDeadlines: 1,
  });

  const [todaySchedule] = useState<TodaySchedule[]>([
    {
      id: "1",
      time: "09:00-10:00",
      subject: "Data Structures",
      batch: "BTech CSE 2024",
      section: "Section A",
      classroom: "CS-101",
      type: "Lecture",
      status: "completed",
    },
    {
      id: "2",
      time: "10:00-11:00",
      subject: "Algorithms Lab",
      batch: "BTech CSE 2024",
      section: "Section A",
      classroom: "CS-Lab-1",
      type: "Lab",
      status: "ongoing",
    },
    {
      id: "3",
      time: "11:30-12:30",
      subject: "Database Systems",
      batch: "BTech CSE 2024",
      section: "Section B",
      classroom: "CS-102",
      type: "Lecture",
      status: "upcoming",
    },
    {
      id: "4",
      time: "14:00-15:00",
      subject: "Software Engineering",
      batch: "BTech CSE 2024",
      section: "Section C",
      classroom: "CS-103",
      type: "Lecture",
      status: "upcoming",
    },
  ]);

  const [alerts] = useState<Alert[]>([
    {
      id: "1",
      type: "urgent",
      title: "Attendance Marking Pending",
      message: "Class 10-B (Period 2) - Data Structures",
      timestamp: "2 hours ago",
      action: "Mark Attendance",
    },
    {
      id: "2",
      type: "warning",
      title: "Marks Entry Deadline",
      message: "Mid-Term exams marks due tomorrow",
      timestamp: "1 day ago",
      action: "Enter Marks",
    },
    {
      id: "3",
      type: "info",
      title: "New Messages",
      message: "3 unread messages from parents",
      timestamp: "30 minutes ago",
      action: "View Messages",
    },
  ]);

  const [announcements] = useState<Announcement[]>([
    {
      id: "1",
      title: "Mid-Term Examination Schedule",
      content:
        "The mid-term examination schedule has been published. Please review and inform students.",
      priority: "high",
      timestamp: "2 hours ago",
      author: "Academic Office",
    },
    {
      id: "2",
      title: "Faculty Meeting Reminder",
      content:
        "Monthly faculty meeting scheduled for Friday at 3:00 PM in the conference room.",
      priority: "medium",
      timestamp: "1 day ago",
      author: "Dean's Office",
    },
    {
      id: "3",
      title: "Library Resources Update",
      content:
        "New digital resources have been added to the library portal. Check the updated catalog.",
      priority: "low",
      timestamp: "3 days ago",
      author: "Library",
    },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-100";
      case "ongoing":
        return "text-blue-600 bg-blue-100";
      case "upcoming":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case "info":
        return <Bell className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-red-500 bg-red-50";
      case "medium":
        return "border-l-yellow-500 bg-yellow-50";
      case "low":
        return "border-l-blue-500 bg-blue-50";
      default:
        return "border-l-gray-500 bg-gray-50";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Faculty Dashboard</h1>
          <p className="text-gray-600">
            Welcome back! Here's your overview for{" "}
            {currentTime.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-mono text-blue-600">
            {currentTime.toLocaleTimeString()}
          </div>
          <div className="text-sm text-gray-500">Current Time</div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Students
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {quickStats.totalStudents}
              </p>
            </div>
            <Users className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Classes Today</p>
              <p className="text-2xl font-semibold text-gray-900">
                {quickStats.classesToday}
              </p>
            </div>
            <Calendar className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Pending Attendance
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {quickStats.pendingAttendance}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Unread Messages
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {quickStats.unreadMessages}
              </p>
            </div>
            <MessageSquare className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Upcoming Deadlines
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {quickStats.upcomingDeadlines}
              </p>
            </div>
            <Clock className="w-8 h-8 text-red-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Today's Schedule
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {todaySchedule.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-sm font-medium text-gray-900">
                          {classItem.time}
                        </div>
                        <div
                          className={`text-xs px-2 py-1 rounded-full ${getStatusColor(
                            classItem.status
                          )}`}
                        >
                          {classItem.status}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {classItem.subject}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {classItem.batch} - {classItem.section}
                        </p>
                        <p className="text-sm text-gray-500">
                          {classItem.classroom} • {classItem.type}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {classItem.status === "ongoing" && (
                        <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700">
                          Mark Attendance
                        </button>
                      )}
                      {classItem.status === "upcoming" && (
                        <button className="px-3 py-1 bg-gray-600 text-white text-sm rounded-md hover:bg-gray-700">
                          View Details
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Alerts & Quick Actions */}
        <div className="space-y-6">
          {/* Actionable Alerts */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Bell className="w-5 h-5" />
                To-Do Alerts
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-3 p-3 border rounded-lg"
                  >
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">
                        {alert.title}
                      </h3>
                      <p className="text-sm text-gray-600">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {alert.timestamp}
                      </p>
                      {alert.action && (
                        <button className="mt-2 text-sm text-blue-600 hover:text-blue-800">
                          {alert.action} →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold">Quick Actions</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 text-left">
                  <Users className="w-5 h-5 text-blue-500" />
                  <span className="text-sm font-medium">Attendance</span>
                </button>
                <button className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 text-left">
                  <BookOpen className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium">Gradebook</span>
                </button>
                <button className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 text-left">
                  <Bell className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm font-medium">Announcements</span>
                </button>
                <button className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 text-left">
                  <FileText className="w-5 h-5 text-purple-500" />
                  <span className="text-sm font-medium">Study Materials</span>
                </button>
                <button className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 text-left">
                  <BarChart3 className="w-5 h-5 text-indigo-500" />
                  <span className="text-sm font-medium">Analytics</span>
                </button>
                <button className="flex items-center gap-2 p-3 border rounded-lg hover:bg-gray-50 text-left">
                  <Settings className="w-5 h-5 text-gray-500" />
                  <span className="text-sm font-medium">Settings</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Announcements */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Recent Announcements
          </h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className={`p-4 border-l-4 rounded-r-lg ${getPriorityColor(
                  announcement.priority
                )}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">
                      {announcement.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {announcement.content}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>By {announcement.author}</span>
                      <span>•</span>
                      <span>{announcement.timestamp}</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        announcement.priority === "high"
                          ? "bg-red-100 text-red-800"
                          : announcement.priority === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {announcement.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
