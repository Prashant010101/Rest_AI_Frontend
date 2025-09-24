// src/features/dashboard/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../../api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    Promise.all([
      api.get("/users", { headers: { Authorization: `Bearer ${token}` } }),
      api.get("/restaurants", { headers: { Authorization: `Bearer ${token}` } }),
    ])
    .then(([usersRes, restRes]) => {
      setUsers(usersRes.data || []);
      setRestaurants(restRes.data || []);
      setError("");
    })
    .catch(() => setError("Unable to load dashboard data."));
  }, []);

  if (error) return <div className="mt-10 text-red-600 text-center">{error}</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-8">Admin Dashboard</h2>
      <section className="mb-8">
        <h3 className="font-semibold mb-3">All Users</h3>
        <table className="bg-white w-full rounded-xl shadow table-fixed">
          <thead>
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Email</th>
              <th className="px-3 py-2 text-left">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td className="px-3 py-2">{u.name}</td>
                <td className="px-3 py-2">{u.email}</td>
                <td className="px-3 py-2 capitalize">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section>
        <h3 className="font-semibold mb-3">Restaurants</h3>
        <table className="bg-white w-full rounded-xl shadow table-fixed">
          <thead>
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Owner</th>
              <th className="px-3 py-2 text-left">Email</th>
            </tr>
          </thead>
          <tbody>
            {restaurants.map(r => (
              <tr key={r.id}>
                <td className="px-3 py-2">{r.name}</td>
                <td className="px-3 py-2">{r.owner?.name || "N/A"}</td>
                <td className="px-3 py-2">{r.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
