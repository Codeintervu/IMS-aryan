import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  BookOpen,
  Bell,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Calendar,
  Clock,
  MessageSquare,
  TrendingUp,
  Award,
  User,
} from "lucide-react";

const FacultyLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/faculty/login");
  };

  const navigation = [
    {
      name: "Dashboard",
      href: "/faculty",
      icon: Home,
      current: location.pathname === "/faculty",
    },
    {
      name: "Profile",
      href: "/faculty/profile",
      icon: User,
      current: location.pathname === "/faculty/profile",
    },
    {
      name: "Attendance Management",
      href: "/faculty/attendance",
      icon: Users,
      current: location.pathname === "/faculty/attendance",
    },
    {
      name: "Gradebook",
      href: "/faculty/gradebook",
      icon: BookOpen,
      current: location.pathname === "/faculty/gradebook",
    },
    {
      name: "Study Materials",
      href: "/faculty/materials",
      icon: FileText,
      current: location.pathname === "/faculty/materials",
    },
    {
      name: "Communication Hub",
      href: "/faculty/communication",
      icon: MessageSquare,
      current: location.pathname === "/faculty/communication",
    },
    {
      name: "Analytics",
      href: "/faculty/analytics",
      icon: BarChart3,
      current: location.pathname === "/faculty/analytics",
    },
    {
      name: "Settings",
      href: "/faculty/settings",
      icon: Settings,
      current: location.pathname === "/faculty/settings",
    },
  ];

  const quickStats = [
    {
      name: "Today's Classes",
      value: "4",
      icon: Calendar,
      color: "text-blue-600",
    },
    {
      name: "Pending Attendance",
      value: "2",
      icon: Clock,
      color: "text-yellow-600",
    },
    {
      name: "Unread Messages",
      value: "3",
      icon: MessageSquare,
      color: "text-purple-600",
    },
    {
      name: "Average Grade",
      value: "A-",
      icon: Award,
      color: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          sidebarOpen ? "block" : "hidden"
        }`}
      >
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75"
          onClick={() => setSidebarOpen(false)}
        />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              type="button"
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 flex items-center px-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700">
                    Faculty Portal
                  </p>
                  <p className="text-xs text-gray-500">Dr. Sarah Johnson</p>
                </div>
              </div>
            </div>
            <nav className="mt-5 px-2 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${
                      item.current
                        ? "bg-blue-100 text-blue-900"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
                  >
                    <Icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex-1 flex flex-col min-h-0 bg-white border-r border-gray-200">
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700">
                    Faculty Portal
                  </p>
                  <p className="text-xs text-gray-500">Dr. Sarah Johnson</p>
                </div>
              </div>
            </div>
            <nav className="mt-5 flex-1 px-2 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${
                      item.current
                        ? "bg-blue-100 text-blue-900"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
                  >
                    <Icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </a>
                );
              })}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
            <button
              onClick={handleLogout}
              className="flex-shrink-0 w-full group block"
            >
              <div className="flex items-center">
                <div>
                  <LogOut className="inline-block h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    Sign out
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64 flex flex-col flex-1">
        {/* Top navigation */}
        <div className="sticky top-0 z-10 lg:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 bg-gray-50">
          <button
            type="button"
            className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">
                  Faculty Portal
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                {/* Quick Stats */}
                <div className="hidden md:flex items-center space-x-4">
                  {quickStats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={stat.name}
                        className="flex items-center space-x-2"
                      >
                        <Icon className={`w-4 h-4 ${stat.color}`} />
                        <span className="text-sm text-gray-600">
                          {stat.name}:
                        </span>
                        <span className="text-sm font-medium text-gray-900">
                          {stat.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-700">
                      Dr. Sarah Johnson
                    </p>
                    <p className="text-xs text-gray-500">Computer Science</p>
                  </div>
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default FacultyLayout;
