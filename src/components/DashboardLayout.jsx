// src/components/DashboardLayout.jsx
import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

export default function DashboardLayout() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  if (!role) {
    // Not logged in or role missing – redirect to login
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-amber-700 text-white p-4 font-bold text-xl">
        {role === "admin" ? "Admin Dashboard" : "Merchant Dashboard"}
      </header>
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-64 bg-white shadow-md p-6 flex flex-col gap-4">
          <Link to={role === "admin" ? "/admin-dashboard" : "/merchant-dashboard"} className="text-amber-700 font-semibold">Dashboard Home</Link>
          {role === "admin" && (
            <>
              <Link to="/admin-users" className="text-gray-700">Users</Link>
              <Link to="/admin-restaurants" className="text-gray-700">Restaurants</Link>
            </>
          )}
          {role === "merchant" && (
            <>
              <Link to="/my-restaurants" className="text-gray-700">My Restaurants</Link>
              <Link to="/merchant-stats" className="text-gray-700">Statistics</Link>
            </>
          )}
        </nav>
        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
