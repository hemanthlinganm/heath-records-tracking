import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";   // ✅ PHASE 4 STEP 1

export default function DashboardLayout() {
  const { user, logout } = useAuth();               // ✅ PHASE 4 STEP 2

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 space-y-6">
        <h2 className="text-xl font-bold">Health Portal</h2>

        <nav className="space-y-3 text-gray-700">
          <Link to="/dashboard" className="block hover:text-blue-600">Overview</Link>
          <Link to="/dashboard/records" className="block hover:text-blue-600">Medical Records</Link>
          <Link to="/dashboard/insurance" className="block hover:text-blue-600">Insurance</Link>
          <Link to="/dashboard/family" className="block hover:text-blue-600">Family Access</Link>
          <Link to="/dashboard/emergency" className="block hover:text-blue-600">Emergency QR</Link>
          <Link to="/dashboard/logs" className="block hover:text-blue-600">Activity Logs</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        {/* Top Bar */}
        <header className="bg-white shadow flex justify-between items-center px-6 py-3">
          <p className="font-medium text-gray-700">
            Welcome, {user?.name || "Guest"} ({user?.role || "Unknown"})
          </p>
          <button
            onClick={logout}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Logout
          </button>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
