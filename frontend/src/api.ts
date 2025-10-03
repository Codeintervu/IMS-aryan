export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

function getAuthToken(): string | null {
  try {
    return localStorage.getItem("token");
  } catch {
    return null;
  }
}

export async function api<T = any>(
  path: string,
  options: {
    method?: HttpMethod;
    body?: any;
    token?: string | null;
    params?: Record<string, any>;
  } = {}
): Promise<T> {
  let url = `${API_BASE}${path}`;

  // Handle query parameters
  if (options.params) {
    const searchParams = new URLSearchParams();
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const token = options.token ?? getAuthToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(url, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || `Request failed: ${res.status}`);
  }
  const text = await res.text();
  return text ? (JSON.parse(text) as T) : (undefined as unknown as T);
}

export const endpoints = {
  health: () => api("/health"),
  login: (email: string, password: string) =>
    api<{ token: string; user: any }>("/api/auth/login", {
      method: "POST",
      body: { email, password },
    }),
  register: (name: string, email: string, password: string) =>
    api<{ token: string; user: any }>("/api/auth/register", {
      method: "POST",
      body: { name, email, password },
    }),
  studentMe: () => api<{ user: any }>("/api/student/me"),
  updateStudentMe: (profile: any) =>
    api<{ user: any }>("/api/student/me", { method: "PUT", body: { profile } }),
  adminAdmissionsSummary: () =>
    api<Record<string, number>>("/api/admin/admissions/summary"),
  adminCoursesList: () =>
    api<{
      items: any[];
      page: number;
      total: number;
      limit: number;
      totalPages: number;
    }>("/api/admin/courses"),
  adminAttendanceSummary: (dateIso: string) =>
    api<Record<string, number>>(
      `/api/admin/attendance/summary?date=${encodeURIComponent(dateIso)}`
    ),
  adminTimetablesList: (params?: {
    className?: string;
    day?: string;
    q?: string;
    page?: number;
    limit?: number;
  }) => {
    return api<{
      items: any[];
      page: number;
      total: number;
      limit: number;
      totalPages: number;
    }>("/api/admin/timetables", { params });
  },
  adminAdmissionsList: (params?: {
    status?: string;
    startDate?: string;
    endDate?: string;
    q?: string;
    dept?: string;
    page?: number;
    limit?: number;
  }) => {
    const q = new URLSearchParams();
    if (params?.status) q.set("status", params.status);
    if (params?.startDate) q.set("startDate", params.startDate);
    if (params?.endDate) q.set("endDate", params.endDate);
    if (params?.q) q.set("q", params.q);
    if (params?.dept) q.set("dept", params.dept);
    if (params?.page) q.set("page", String(params.page));
    if (params?.limit) q.set("limit", String(params.limit));
    const qs = q.toString();
    return api<{
      items: any[];
      page: number;
      total: number;
      limit: number;
      totalPages: number;
    }>(`/api/admin/admissions${qs ? `?${qs}` : ""}`);
  },
  adminAdmissionCreate: (payload: {
    studentId?: string;
    studentName: string;
    admissionDate?: string;
    course: string;
    departments?: string[];
  }) => api<any>("/api/admin/admissions", { method: "POST", body: payload }),

  // Faculty Management
  adminFacultyList: (params?: any) =>
    api<{
      items: any[];
      page: number;
      total: number;
      limit: number;
      totalPages: number;
    }>("/api/admin/faculty", { params }),
  adminFacultyCreate: (payload: any) =>
    api<any>("/api/admin/faculty", { method: "POST", body: payload }),
  adminFacultyUpdate: (id: string, payload: any) =>
    api<any>(`/api/admin/faculty/${id}`, { method: "PUT", body: payload }),
  adminFacultyDelete: (id: string) =>
    api<any>(`/api/admin/faculty/${id}`, { method: "DELETE" }),

  // Course Management
  adminCourseList: (params?: any) =>
    api<{
      items: any[];
      page: number;
      total: number;
      limit: number;
      totalPages: number;
    }>("/api/admin/courses", { params }),
  adminCourseCreate: (payload: any) =>
    api<any>("/api/admin/courses", { method: "POST", body: payload }),
  adminCourseUpdate: (id: string, payload: any) =>
    api<any>(`/api/admin/courses/${id}`, { method: "PUT", body: payload }),
  adminCourseDelete: (id: string) =>
    api<any>(`/api/admin/courses/${id}`, { method: "DELETE" }),

  // Attendance Management
  adminAttendanceList: (params?: any) =>
    api<{
      items: any[];
      page: number;
      total: number;
      limit: number;
      totalPages: number;
    }>("/api/admin/attendance", { params }),
  adminAttendanceCreate: (payload: any) =>
    api<any>("/api/admin/attendance", { method: "POST", body: payload }),
  adminAttendanceUpdate: (id: string, payload: any) =>
    api<any>(`/api/admin/attendance/${id}`, { method: "PUT", body: payload }),
  adminAttendanceDelete: (id: string) =>
    api<any>(`/api/admin/attendance/${id}`, { method: "DELETE" }),
  adminAttendanceBulkCreate: (payload: any[]) =>
    api<any>("/api/admin/attendance/bulk", { method: "POST", body: payload }),

  // Marksheets Management
  adminMarksheetsList: (params?: any) =>
    api<{
      items: any[];
      page: number;
      total: number;
      limit: number;
      totalPages: number;
    }>("/api/admin/marksheets", { params }),
  adminMarksheetCreate: (payload: any) =>
    api<any>("/api/admin/marksheets", { method: "POST", body: payload }),
  adminMarksheetUpdate: (id: string, payload: any) =>
    api<any>(`/api/admin/marksheets/${id}`, { method: "PUT", body: payload }),
  adminMarksheetDelete: (id: string) =>
    api<any>(`/api/admin/marksheets/${id}`, { method: "DELETE" }),

  // Timetable Management
  adminTimetableCreate: (payload: any) =>
    api<any>("/api/admin/timetables", { method: "POST", body: payload }),
  adminTimetableUpdate: (id: string, payload: any) =>
    api<any>(`/api/admin/timetables/${id}`, { method: "PUT", body: payload }),
  adminTimetableDelete: (id: string) =>
    api<any>(`/api/admin/timetables/${id}`, { method: "DELETE" }),
};
