// src/features/dashboard/MerchantDashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../../api";

export default function MerchantDashboard() {
  const [restaurants, setRestaurants] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    api.get("/restaurants/my_restaurants", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setRestaurants(res.data.restaurants || []))
      .catch(() => setError("Could not fetch your restaurants."));
  }, []);

  if (error) return <div className="text-center text-red-600 mt-10">{error}</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-8">My Restaurants</h2>
      {restaurants.length === 0 ? (
        <div>No restaurants found.</div>
      ) : (
        <table className="w-full bg-white rounded-xl shadow">
          <thead>
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Pending Reservations</th>
              <th className="px-3 py-2 text-left">Total Reservations</th>
            </tr>
          </thead>
          <tbody>
            {restaurants.map(r => (
              <tr key={r.id}>
                <td className="px-3 py-2">{r.name}</td>
                <td className="px-3 py-2">{r.pending_reservations}</td>
                <td className="px-3 py-2">{r.reservations_count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// // src/features/dashboard/MerchantDashboard.jsx

// import React from "react";
// import { Link } from "react-router-dom";

// const DUMMY_DATA = {
//   tables: { total: 20, available: 12, occupied: 8 },
//   employees: { total: 6 },
//   menuItems: { total: 42 },
//   reservations: [
//     { id: 1, customer: "Amit", time: "1:30 PM", status: "upcoming" },
//     { id: 2, customer: "Sara", time: "2:00 PM", status: "upcoming" },
//   ],
// };

// const statusColor = (status) =>
//   status === "available"
//     ? "bg-green-100 text-green-700"
//     : "bg-red-100 text-red-700";

// export default function MerchantDashboard() {
//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <h1 className="text-4xl font-bold text-amber-700 mb-8 text-center">Merchant Dashboard</h1>
//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
//         <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center">
//           <div className="text-2xl font-bold">{DUMMY_DATA.tables.total}</div>
//           <div className="text-gray-600">Total Tables</div>
//           <div className="flex gap-4 mt-2 text-sm">
//             <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
//               Available: {DUMMY_DATA.tables.available}
//             </span>
//             <span className="bg-red-100 text-red-700 px-2 py-1 rounded">
//               Occupied: {DUMMY_DATA.tables.occupied}
//             </span>
//           </div>
//           <Link to="/tables" className="mt-3 text-amber-700 font-medium hover:underline">
//             Manage Tables
//           </Link>
//         </div>
//         <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center">
//           <div className="text-2xl font-bold">{DUMMY_DATA.employees.total}</div>
//           <div className="text-gray-600">Employees</div>
//           <Link to="/employees" className="mt-4 text-amber-700 font-medium hover:underline">
//             Manage Employees
//           </Link>
//         </div>
//         <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center">
//           <div className="text-2xl font-bold">{DUMMY_DATA.menuItems.total}</div>
//           <div className="text-gray-600">Menu Items</div>
//           <Link to="/menu" className="mt-4 text-amber-700 font-medium hover:underline">
//             Manage Menu
//           </Link>
//         </div>
//       </div>
//       {/* Tables Section */}
//       <div className="bg-white rounded-xl shadow mb-8 p-6">
//         <h2 className="text-2xl font-semibold text-gray-800 mb-4">Table Status</h2>
//         <div className="flex flex-wrap gap-3">
//           {[...Array(DUMMY_DATA.tables.total)].map((_, idx) => (
//             <div
//               key={idx}
//               className={`w-28 h-20 flex flex-col items-center justify-center rounded-lg border ${
//                 idx < DUMMY_DATA.tables.available
//                   ? "border-green-200 bg-green-50"
//                   : "border-red-200 bg-red-50"
//               }`}
//             >
//               <span className="font-bold text-lg">Table {idx + 1}</span>
//               <span
//                 className={`mt-2 text-xs font-semibold px-2 py-1 rounded ${
//                   idx < DUMMY_DATA.tables.available
//                     ? "bg-green-100 text-green-700"
//                     : "bg-red-100 text-red-700"
//                 }`}
//               >
//                 {idx < DUMMY_DATA.tables.available ? "Available" : "Occupied"}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>
//       {/* Reservations */}
//       <div className="bg-white rounded-xl shadow mb-8 p-6">
//         <h2 className="text-2xl font-semibold text-gray-800 mb-4">Upcoming Reservations</h2>
//         {DUMMY_DATA.reservations.length === 0 ? (
//           <p className="text-gray-500">No upcoming reservations.</p>
//         ) : (
//           <ul className="divide-y">
//             {DUMMY_DATA.reservations.map((r) => (
//               <li key={r.id} className="flex justify-between py-3 items-center">
//                 <div>
//                   <span className="font-medium">{r.customer}</span> at <span>{r.time}</span>
//                 </div>
//                 <span className="text-xs bg-blue-100 text-blue-700 rounded px-2 py-1">{r.status}</span>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//       {/* Employees & Menu Quick Actions */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//         <div className="bg-white rounded-xl shadow p-6">
//           <h2 className="text-xl font-semibold text-gray-800 mb-3">Employees</h2>
//           <ul className="mb-2">
//             <li className="text-gray-600">Employee 1 – Waiter</li>
//             <li className="text-gray-600">Employee 2 – Chef</li>
//             <li className="text-gray-400">and {DUMMY_DATA.employees.total - 2} more...</li>
//           </ul>
//           <Link to="/employees/add" className="text-amber-700 font-medium hover:underline">
//             Add Employee
//           </Link>
//         </div>
//         <div className="bg-white rounded-xl shadow p-6">
//           <h2 className="text-xl font-semibold text-gray-800 mb-3">Menu</h2>
//           <ul className="mb-2">
//             <li className="text-gray-600">Pizza – Available</li>
//             <li className="text-gray-600">Burger – Low Stock</li>
//             <li className="text-gray-400">and {DUMMY_DATA.menuItems.total - 2} more...</li>
//           </ul>
//           <Link to="/menu/add" className="text-amber-700 font-medium hover:underline">
//             Add Menu Item
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }
