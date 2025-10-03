import React, { useEffect, useState } from "react";
import {
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  TrendingUp,
  Award,
  CheckCircle,
  XCircle,
  AlertCircle,
  BarChart3,
  PieChart,
  Activity,
  UserCheck,
  FileText,
  Settings,
  Bell,
  RefreshCw,
} from "lucide-react";

interface DashboardStats {
  totalStudents: number;
  totalFaculty: number;
  totalCourses: number;
  totalBatches: number;
  attendanceRate: number;
  passRate: number;
  activePrograms: number;
  upcomingEvents: number;
}

interface ChartData {
  name: string;
  value: number;
  color: string;
}

interface RecentActivity {
  id: string;
  type: "admission" | "attendance" | "marks" | "event";
  title: string;
  description: string;
  timestamp: string;
  status: "success" | "warning" | "error";
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    totalFaculty: 0,
    totalCourses: 0,
    totalBatches: 0,
    attendanceRate: 0,
    passRate: 0,
    activePrograms: 0,
    upcomingEvents: 0,
  });
  const [, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "1y">(
    "30d"
  );

  // Mock data
  const mockStats: DashboardStats = {
    totalStudents: 2847,
    totalFaculty: 156,
    totalCourses: 89,
    totalBatches: 24,
    attendanceRate: 87.5,
    passRate: 92.3,
    activePrograms: 12,
    upcomingEvents: 8,
  };

  const departmentData: ChartData[] = [
    { name: "CSE", value: 45, color: "#3B82F6" },
    { name: "ECE", value: 25, color: "#10B981" },
    { name: "EE", value: 15, color: "#F59E0B" },
    { name: "Civil", value: 10, color: "#EF4444" },
    { name: "Mechanical", value: 5, color: "#8B5CF6" },
  ];

  const attendanceData = [
    { day: "Mon", present: 95, absent: 5 },
    { day: "Tue", present: 88, absent: 12 },
    { day: "Wed", present: 92, absent: 8 },
    { day: "Thu", present: 87, absent: 13 },
    { day: "Fri", present: 90, absent: 10 },
    { day: "Sat", present: 85, absent: 15 },
    { day: "Sun", present: 0, absent: 0 },
  ];

  const recentActivities: RecentActivity[] = [
    {
      id: "1",
      type: "admission",
      title: "New Admission",
      description: "John Doe admitted to BTech CSE 2024-28 batch",
      timestamp: "2 hours ago",
      status: "success",
    },
    {
      id: "2",
      type: "attendance",
      title: "Attendance Alert",
      description: "Low attendance in CS101 - Section A (65%)",
      timestamp: "4 hours ago",
      status: "warning",
    },
    {
      id: "3",
      type: "marks",
      title: "Results Published",
      description: "Midterm results for Semester 3 published",
      timestamp: "6 hours ago",
      status: "success",
    },
    {
      id: "4",
      type: "event",
      title: "Upcoming Event",
      description: "Tech Fest 2024 registration closes tomorrow",
      timestamp: "1 day ago",
      status: "success",
    },
  ];

  const upcomingEvents = [
    {
      id: "1",
      title: "Tech Fest 2024",
      date: "2024-02-15",
      time: "09:00 AM",
      type: "Academic",
      status: "upcoming",
    },
    {
      id: "2",
      title: "Faculty Meeting",
      date: "2024-02-12",
      time: "02:00 PM",
      type: "Meeting",
      status: "upcoming",
    },
    {
      id: "3",
      title: "Midterm Exams",
      date: "2024-02-20",
      time: "10:00 AM",
      type: "Academic",
      status: "upcoming",
    },
  ];

  useEffect(() => {
    loadDashboardData();
  }, [timeRange]);

  function loadDashboardData() {
    setLoading(true);
    setTimeout(() => {
      setStats(mockStats);
      setLoading(false);
    }, 1000);
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "warning":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case "error":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Activity className="w-4 h-4 text-blue-500" />;
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "admission":
        return <Users className="w-4 h-4" />;
      case "attendance":
        return <UserCheck className="w-4 h-4" />;
      case "marks":
        return <Award className="w-4 h-4" />;
      case "event":
        return <Calendar className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-gray-600">Institute Management System Overview</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button
            onClick={loadDashboardData}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">
                Total Students
              </p>
              <p className="text-3xl font-bold">
                {stats.totalStudents.toLocaleString()}
              </p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-blue-200 mr-1" />
                <span className="text-blue-200 text-sm">
                  +12% from last month
                </span>
              </div>
            </div>
            <Users className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">
                Faculty Members
              </p>
              <p className="text-3xl font-bold">{stats.totalFaculty}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-200 mr-1" />
                <span className="text-green-200 text-sm">
                  +5% from last month
                </span>
              </div>
            </div>
            <GraduationCap className="w-12 h-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">
                Active Programs
              </p>
              <p className="text-3xl font-bold">{stats.activePrograms}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-purple-200 mr-1" />
                <span className="text-purple-200 text-sm">+2 new programs</span>
              </div>
            </div>
            <BookOpen className="w-12 h-12 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium">
                Attendance Rate
              </p>
              <p className="text-3xl font-bold">{stats.attendanceRate}%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-orange-200 mr-1" />
                <span className="text-orange-200 text-sm">
                  +3.2% from last week
                </span>
              </div>
            </div>
            <UserCheck className="w-12 h-12 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Department Distribution
            </h3>
            <PieChart className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {departmentData.map((dept) => (
              <div
                key={dept.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: dept.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-900">
                    {dept.name}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${dept.value}%`,
                        backgroundColor: dept.color,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8">
                    {dept.value}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Attendance Trend */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Weekly Attendance Trend
            </h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {attendanceData.map((day) => (
              <div key={day.day} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-900 w-8">
                    {day.day}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">
                      Present: {day.present}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    Absent: {day.absent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities and Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Recent Activities
            </h3>
            <Bell className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50"
              >
                <div className="flex-shrink-0 mt-1">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </p>
                    {getStatusIcon(activity.status)}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-500">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Upcoming Events
            </h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50"
              >
                <div className="flex-shrink-0 mt-1">
                  <Calendar className="w-4 h-4 text-blue-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium text-gray-900">
                      {event.title}
                    </p>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {event.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    {new Date(event.date).toLocaleDateString()} at {event.time}
                  </p>
                  <p className="text-xs text-gray-500">
                    Status: {event.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <button className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <Users className="w-6 h-6 text-blue-500" />
            <span className="text-sm font-medium text-gray-900">
              Add Student
            </span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <GraduationCap className="w-6 h-6 text-green-500" />
            <span className="text-sm font-medium text-gray-900">
              Add Faculty
            </span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <BookOpen className="w-6 h-6 text-purple-500" />
            <span className="text-sm font-medium text-gray-900">
              Add Course
            </span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <Calendar className="w-6 h-6 text-orange-500" />
            <span className="text-sm font-medium text-gray-900">Schedule</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <FileText className="w-6 h-6 text-red-500" />
            <span className="text-sm font-medium text-gray-900">Reports</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            <Settings className="w-6 h-6 text-gray-500" />
            <span className="text-sm font-medium text-gray-900">Settings</span>
          </button>
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-semibold text-gray-900">
              System Health
            </h4>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Database</span>
              <span className="text-green-600 font-medium">Online</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">API Server</span>
              <span className="text-green-600 font-medium">Online</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">File Storage</span>
              <span className="text-green-600 font-medium">Online</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-semibold text-gray-900">Performance</h4>
            <Activity className="w-5 h-5 text-blue-500" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Response Time</span>
              <span className="text-green-600 font-medium">45ms</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Uptime</span>
              <span className="text-green-600 font-medium">99.9%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Active Users</span>
              <span className="text-blue-600 font-medium">247</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-md font-semibold text-gray-900">
              Notifications
            </h4>
            <Bell className="w-5 h-5 text-orange-500" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Unread</span>
              <span className="text-orange-600 font-medium">12</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Today</span>
              <span className="text-blue-600 font-medium">8</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">This Week</span>
              <span className="text-gray-600 font-medium">45</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
