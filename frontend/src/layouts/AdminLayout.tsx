import { Outlet, Navigate, useLocation } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import { useAuth } from "../AuthContext";
import { ShieldCheck } from "lucide-react";

export default function AdminLayout() {
  const { user } = useAuth();
  const location = useLocation();
  if (!user || user.role !== "admin")
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  return (
    <div className="h-screen flex flex-col">
      <header className="h-12 border-b bg-white flex items-center px-4 gap-3">
        <ShieldCheck size={18} className="text-blue-600" />
        <div className="font-semibold">IMS Admin</div>
        <div className="ml-auto text-sm text-gray-600">{user?.name}</div>
      </header>
      <div className="flex flex-1 min-h-0">
        <AdminSidebar />
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
