import React, { useEffect, useState } from "react";
import { endpoints } from "../api";
import { useAuth } from "../AuthContext";

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState<Record<string, number>>({});
  const [courses, setCourses] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<Record<string, number>>({});
  const [timetables, setTimetables] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const todayIso = new Date().toISOString().slice(0, 10);
        const [sum, courseRes, att, tt] = await Promise.all([
          endpoints.adminAdmissionsSummary(),
          endpoints.adminCoursesList(),
          endpoints.adminAttendanceSummary(todayIso),
          endpoints.adminTimetablesList({}),
        ]);
        setSummary(sum);
        setCourses(courseRes.items || []);
        setAttendance(att);
        setTimetables(tt || []);
      } catch (e: any) {
        setError(e.message || "Failed to load");
      }
    }
    load();
  }, []);

  if (!user || user.role !== "admin")
    return <div className="p-6">Not an admin.</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      {error && <div className="text-red-600">{error}</div>}
      <section>
        <h2 className="text-xl font-semibold mb-2">Admissions Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(summary).map(([k, v]) => (
            <div key={k} className="rounded-lg border bg-white p-4 shadow-sm">
              <div className="text-xs uppercase text-gray-500">{k}</div>
              <div className="text-3xl font-bold mt-1">{v}</div>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">Attendance Today</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {Object.entries(attendance).map(([k, v]) => (
            <div key={k} className="rounded-lg border bg-white p-4 shadow-sm">
              <div className="text-xs uppercase text-gray-500">{k}</div>
              <div className="text-2xl font-bold mt-1">{v}</div>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">Timetables</h2>
        <div className="border rounded bg-white shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="p-2 border-b">Class</th>
                <th className="p-2 border-b">Day</th>
                <th className="p-2 border-b">Period</th>
                <th className="p-2 border-b">Subject</th>
              </tr>
            </thead>
            <tbody>
              {timetables.map((t) => (
                <tr key={t._id}>
                  <td className="p-2 border-b">{t.className}</td>
                  <td className="p-2 border-b">{t.day}</td>
                  <td className="p-2 border-b">{t.period}</td>
                  <td className="p-2 border-b">{t.subject}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">Courses</h2>
        <div className="border rounded bg-white shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="p-2 border-b">Code</th>
                <th className="p-2 border-b">Title</th>
                <th className="p-2 border-b">Credits</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c._id}>
                  <td className="p-2 border-b">{c.code}</td>
                  <td className="p-2 border-b">{c.title}</td>
                  <td className="p-2 border-b">{c.credits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
