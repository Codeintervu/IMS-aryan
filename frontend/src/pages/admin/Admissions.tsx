import React, { useEffect, useMemo, useState } from "react";
import { endpoints, api } from "../../api";

const COURSES = ["Diploma", "BTech", "MTech", "MBA", "MCA"] as const;
type Course = (typeof COURSES)[number];
type Form = {
  studentId: string;
  studentName: string;
  admissionDate: string;
  course: Course;
};

const AdmissionsPage: React.FC = () => {
  const [status, setStatus] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [deptFilter, setDeptFilter] = useState<string>("");
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  async function load() {
    try {
      setLoading(true);
      const res = await endpoints.adminAdmissionsList({
        status: status || undefined,
        q: search || undefined,
        dept: deptFilter || undefined,
        page,
        limit: 10,
      });
      setItems(res.items || []);
      setTotalPages(res.totalPages || 1);
    } catch (e: any) {
      setError(e.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [status, search, deptFilter, page]);

  const [form, setForm] = useState<Form>({
    studentId: "",
    studentName: "",
    admissionDate: "",
    course: COURSES[1],
  });
  const [departments, setDepartments] = useState<string[]>([]);
  const canSubmit = useMemo(
    () => !!(form.studentName && form.course),
    [form.studentName, form.course]
  );

  function friendly(message: string, label: string) {
    if (!message) return "";
    if (/Too small|min/i.test(message)) return `${label} is required`;
    if (/expected string/i.test(message)) return `${label} is required`;
    if (/Invalid input/i.test(message))
      return `Please enter a valid ${label.toLowerCase()} or leave blank`;
    return message;
  }

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    try {
      await endpoints.adminAdmissionCreate({ ...form, departments });
      setForm({
        studentId: "",
        studentName: "",
        admissionDate: "",
        course: COURSES[1],
      });
      setPage(1);
      setDepartments([]);
      await load();
    } catch (e: any) {
      // Try to parse backend validation errors
      try {
        const data = JSON.parse(e.message || "{}");
        if (data?.details?.fieldErrors) {
          const fe: Record<string, string> = {};
          for (const [k, v] of Object.entries<any>(data.details.fieldErrors)) {
            if (Array.isArray(v) && v.length) fe[k] = String(v[0]);
          }
          setFieldErrors(fe);
          setError("Please fix the highlighted fields.");
        } else {
          setError(data?.error || "Failed to create");
        }
      } catch {
        setError(e.message || "Failed to create");
      }
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Admissions</h1>
      {error && <div className="text-red-600 text-sm">{error}</div>}

      <div className="rounded border bg-white p-4 shadow-sm">
        <h2 className="font-medium mb-3">New Admission</h2>
        <form
          className="grid grid-cols-1 sm:grid-cols-5 gap-3"
          onSubmit={onCreate}
        >
          <input
            className="border p-2"
            placeholder="Student ID (auto if empty)"
            value={form.studentId}
            onChange={(e) => setForm({ ...form, studentId: e.target.value })}
          />
          {fieldErrors.studentId && (
            <div className="text-xs text-red-600 sm:col-span-5">
              {friendly(fieldErrors.studentId, "Student ID")}
            </div>
          )}
          <input
            className="border p-2"
            placeholder="Student Name"
            value={form.studentName}
            onChange={(e) => setForm({ ...form, studentName: e.target.value })}
          />
          {fieldErrors.studentName && (
            <div className="text-xs text-red-600 sm:col-span-5">
              {friendly(fieldErrors.studentName, "Student name")}
            </div>
          )}
          <input
            className="border p-2"
            type="date"
            placeholder="Date (defaults today)"
            value={form.admissionDate}
            onChange={(e) =>
              setForm({ ...form, admissionDate: e.target.value })
            }
          />
          {fieldErrors.admissionDate && (
            <div className="text-xs text-red-600 sm:col-span-5">
              {friendly(fieldErrors.admissionDate, "Admission date")}
            </div>
          )}
          <select
            className="border p-2"
            value={form.course}
            onChange={(e) =>
              setForm({ ...form, course: e.target.value as Course })
            }
          >
            {COURSES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {fieldErrors.course && (
            <div className="text-xs text-red-600 sm:col-span-5">
              {friendly(fieldErrors.course, "Course")}
            </div>
          )}

          <button
            className="bg-blue-600 text-white px-4 py-2 disabled:opacity-60"
            disabled={!canSubmit || loading}
            type="submit"
          >
            {loading ? "Saving..." : "Create"}
          </button>
        </form>
        <div className="mt-3">
          <label className="text-sm font-medium">Departments</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            {(form.course === "BTech"
              ? ["CSE", "MTECH", "Civil", "EE", "EEE", "ECE"]
              : form.course === "MTech"
              ? ["Structural engineering", "CSE", "MTECH", "EE"]
              : form.course === "Diploma"
              ? ["Civil", "CSE", "EE", "MTECH", "Mining"]
              : form.course === "MBA"
              ? ["Finance", "Marketing", "HR", "Operations"]
              : ["Computer Applications"]
            ).map((d) => (
              <label key={d} className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={departments.includes(d)}
                  onChange={(e) => {
                    setDepartments((prev) =>
                      e.target.checked
                        ? [...prev, d]
                        : prev.filter((x) => x !== d)
                    );
                  }}
                />
                <span className="text-sm">{d}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded border bg-white p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="flex items-center gap-2">
            <label className="text-sm w-20">Status</label>
            <select
              className="border p-2 flex-1"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm w-20">Search</label>
            <input
              className="border p-2 flex-1"
              placeholder="Name or ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm w-20">Dept</label>
            <input
              className="border p-2 flex-1"
              placeholder="e.g. CSE"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            />
          </div>
        </div>
        <div className="border rounded">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="p-2 border-b">Student</th>
                <th className="p-2 border-b">Course</th>
                <th className="p-2 border-b">Date</th>
                <th className="p-2 border-b">Status</th>
                <th className="p-2 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it._id}>
                  <td className="p-2 border-b">{it.studentName}</td>
                  <td className="p-2 border-b">{it.course}</td>
                  <td className="p-2 border-b">
                    {new Date(it.admissionDate).toLocaleDateString()}
                  </td>
                  <td className="p-2 border-b">
                    <span
                      className={`px-2 py-1 rounded text-xs capitalize ${
                        it.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : it.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {it.status}
                    </span>
                  </td>
                  <td className="p-2 border-b">
                    {it.status === "pending" && (
                      <div className="flex gap-2">
                        <button
                          className="px-2 py-1 border rounded text-xs"
                          onClick={async () => {
                            await api(
                              `/api/admin/admissions/${it._id}/status`,
                              { method: "POST", body: { status: "approved" } }
                            );
                            load();
                          }}
                        >
                          Approve
                        </button>
                        <button
                          className="px-2 py-1 border rounded text-xs"
                          onClick={async () => {
                            await api(
                              `/api/admin/admissions/${it._id}/status`,
                              { method: "POST", body: { status: "rejected" } }
                            );
                            load();
                          }}
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td className="p-3 text-sm text-gray-500" colSpan={4}>
                    No admissions
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="px-3 py-1 border rounded"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Prev
          </button>
          <div className="text-sm">
            Page {page} / {totalPages}
          </div>
          <button
            className="px-3 py-1 border rounded"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdmissionsPage;
