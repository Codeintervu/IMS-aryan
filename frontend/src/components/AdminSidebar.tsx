import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  BookOpenText,
  CalendarCheck2,
  FileSpreadsheet,
  CalendarRange,
  Building2,
  Megaphone,
  Library,
  School,
  UtensilsCrossed,
  BarChart3,
  CalendarDays,
  BriefcaseBusiness,
} from "lucide-react";
import clsx from "clsx";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  {
    to: "/admin/admissions",
    label: "Admissions Management",
    icon: GraduationCap,
  },
  { to: "/admin/faculty", label: "Faculty Management", icon: Users },
  { to: "/admin/courses", label: "Course Management", icon: BookOpenText },
  {
    to: "/admin/attendance",
    label: "Attendance Management",
    icon: CalendarCheck2,
  },
  {
    to: "/admin/marksheets",
    label: "Marksheets Management",
    icon: FileSpreadsheet,
  },
  {
    to: "/admin/timetables",
    label: "Timetables Management",
    icon: CalendarRange,
  },
  { to: "/admin/hostels", label: "Hostels Management", icon: Building2 },
  { to: "/admin/notices", label: "Notices Management", icon: Megaphone },
  { to: "/admin/library", label: "Library Management", icon: Library },
  { to: "/admin/teachers", label: "Teachers Management", icon: School },
  { to: "/admin/canteen", label: "Canteen Management", icon: UtensilsCrossed },
  { to: "/admin/reports", label: "Reports Management", icon: BarChart3 },
  { to: "/admin/events", label: "Events Management", icon: CalendarDays },
  {
    to: "/admin/placements",
    label: "Placements Management",
    icon: BriefcaseBusiness,
  },
] as const;

export default function AdminSidebar() {
  return (
    <aside className="w-64 border-r h-full p-3 space-y-2 bg-white">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/admin"}
          className={({ isActive }) =>
            clsx(
              "flex items-center gap-3 px-3 py-2 rounded transition-colors",
              isActive
                ? "bg-blue-600 text-white"
                : "text-gray-800 hover:bg-gray-100"
            )
          }
        >
          <Icon size={18} />
          <span className="text-sm font-medium">{label}</span>
        </NavLink>
      ))}
    </aside>
  );
}
