import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./AuthContext";
import Login from "./pages/Login";
import StudentProfile from "./pages/StudentProfile";
import Dashboard from "./pages/admin/Dashboard";
import AdminLayout from "./layouts/AdminLayout";
import AdminLogin from "./pages/AdminLogin";
import { Placeholder } from "./pages/admin/Placeholders";
import AdmissionsPage from "./pages/admin/Admissions";
import FacultyPage from "./pages/admin/Faculty";
import FacultyManagement from "./pages/admin/FacultyManagement";
import CoursesPage from "./pages/admin/Courses";
import AttendancePage from "./pages/admin/Attendance";
import MarksheetsPage from "./pages/admin/Marksheets";
import TimetablesPage from "./pages/admin/Timetables";
import HostelsPage from "./pages/admin/Hostels";
import FacultyLayout from "./layouts/FacultyLayout";
import FacultyLogin from "./pages/FacultyLogin";
import FacultyDashboard from "./pages/faculty/Dashboard";
import FacultyAttendance from "./pages/faculty/Attendance";
import FacultyGradebook from "./pages/faculty/Gradebook";
import FacultyStudyMaterials from "./pages/faculty/StudyMaterials";
import FacultyCommunication from "./pages/faculty/Communication";
import FacultyProfile from "./pages/faculty/Profile";

function Nav() {
  const { user, logout } = useAuth();
  return (
    <div className="p-4 border-b flex items-center gap-4">
      <Link to="/">Home</Link>
      {user?.role === "student" && <Link to="/student">My Profile</Link>}
      {user?.role === "admin" && <Link to="/admin">Admin</Link>}
      {user?.role === "faculty" && <Link to="/faculty">Faculty Portal</Link>}
      <div className="ml-auto">
        {user ? (
          <button className="text-sm" onClick={logout}>
            Logout
          </button>
        ) : (
          <div className="flex gap-4">
            <Link to="/login">Student Login</Link>
            <Link to="/admin/login">Admin Login</Link>
            <Link to="/faculty/login">Faculty Login</Link>
          </div>
        )}
      </div>
    </div>
  );
}

function Home() {
  const { user } = useAuth();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">
        Institute Management System
      </h1>
      <div>Logged in as: {user ? `${user.name} (${user.role})` : "Guest"}</div>
      <div className="mt-4 text-sm text-gray-600">
        Use the nav links above to explore.
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/student" element={<StudentProfile />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/faculty/login" element={<FacultyLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="admissions" element={<AdmissionsPage />} />
            <Route path="faculty" element={<FacultyPage />} />
            <Route path="faculty-management" element={<FacultyManagement />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="marksheets" element={<MarksheetsPage />} />
            <Route path="timetables" element={<TimetablesPage />} />
            <Route path="hostels" element={<HostelsPage />} />
            <Route path="notices" element={<Placeholder title="Notices" />} />
            <Route path="library" element={<Placeholder title="Library" />} />
            <Route path="teachers" element={<Placeholder title="Teachers" />} />
            <Route path="canteen" element={<Placeholder title="Canteen" />} />
            <Route path="reports" element={<Placeholder title="Reports" />} />
            <Route path="events" element={<Placeholder title="Events" />} />
            <Route
              path="placements"
              element={<Placeholder title="Placements" />}
            />
          </Route>
          <Route path="/faculty" element={<FacultyLayout />}>
            <Route index element={<FacultyDashboard />} />
            <Route path="dashboard" element={<FacultyDashboard />} />
            <Route path="profile" element={<FacultyProfile />} />
            <Route path="attendance" element={<FacultyAttendance />} />
            <Route path="gradebook" element={<FacultyGradebook />} />
            <Route path="materials" element={<FacultyStudyMaterials />} />
            <Route path="communication" element={<FacultyCommunication />} />
            <Route
              path="analytics"
              element={<Placeholder title="Analytics" />}
            />
            <Route path="settings" element={<Placeholder title="Settings" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
