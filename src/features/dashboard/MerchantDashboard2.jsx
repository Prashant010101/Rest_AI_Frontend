import React from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import 'chart.js/auto';

const salesOverviewData = {
  labels: ['30', '50', '80', '110', '130', '150', '200'],
  datasets: [
    {
      label: 'MOM',
      data: [130, 180, 150, 220, 170, 200, 240],
      borderColor: '#10b981',
      backgroundColor: 'rgba(16,185,129,0.1)',
      tension: 0.4,
      fill: true,
    },
    {
      label: 'Conversion Rate',
      data: [90, 115, 130, 150, 170, 200, 250],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59,130,246,0.1)',
      tension: 0.4,
      fill: true,
    },
  ],
};

const barOverviewData = {
  labels: ['Jane Doft'],
  datasets: [
    {
      label: 'Sales by Month',
      data: [35],
      backgroundColor: ['#3b82f6'],
    },
  ],
};

const latestOrders = [
  {
    id: 'OR-2023-001',
    customer: 'Jane Doe',
    status: 'Shipped',
    statusColor: 'bg-blue-100 text-blue-700',
    total: '$120.50',
    date: '2023-10-26',
  },
  {
    id: 'OR-2023-002',
    customer: 'Jane Doe',
    status: 'Shipped',
    statusColor: 'bg-blue-100 text-blue-700',
    total: '$120.50',
    date: '2023-10-26',
  },
  {
    id: 'OR-2023-003',
    customer: 'Jane Doy',
    status: 'Delivered',
    statusColor: 'bg-green-100 text-green-700',
    total: '$120.50',
    date: '2023-10-26',
  },
];

const notifications = [
  {
    title: 'New order from John Smith',
    desc: "Swastica ID 7xxxx",
    color: 'border-blue-500'
  },
  {
    title: 'Product "Wireless Earbuds" low in stock',
    desc: "",
    color: 'border-yellow-500'
  },
  {
    title: 'Payout processed',
    desc: "",
    color: 'border-green-500'
  }
];

const quickStats = [
  {
    label: "Total Sales",
    value: "$150,000",
    sublabel: "$150,000",
    percent: 100,
    color: "#2563eb"
  },
  {
    label: "Pending",
    value: "15",
    sublabel: "Pending",
    percent: 40,
    color: "#10b981"
  },
  {
    label: "Conversion Rate",
    value: "3.5%",
    sublabel: "",
    percent: 35,
    color: "#f59e42"
  }
];

const doughnutOptions = percent => ({
  plugins: {
    legend: { display: false },
    tooltip: { enabled: false }
  },
  cutout: '80%',
  circumference: 270,
  rotation: -135
});

const getDoughnutData = (percent, color) => ({
  labels: [],
  datasets: [
    {
      data: [percent, 100 - percent],
      backgroundColor: [color, "#f1f5f9"],
      borderWidth: 0
    }
  ]
});

export default function Dashboard() {
  return (
    <div className="bg-[#f7f8fa] min-h-screen p-6 font-sans">
      {/* Top bar */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-2xl font-bold">Dashboard</div>
        <div className="flex items-center space-x-6">
          <input className="bg-white rounded-full px-4 py-2 border border-gray-200 focus:ring w-56" placeholder="Search" />
          <div className="flex items-center space-x-3">
            <button className="relative">
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
                <path d="M12 2C8.13,2 5,5.13 5,9V17L3,19V20H21V19L19,17V9C19,5.13 15.87,2 12,2Z" fill="#94a3b8"/>
              </svg>
            </button>
            <img src="https://randomuser.me/api/portraits/men/31.jpg" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow" />
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="bg-white shadow rounded-xl p-6 w-56 flex flex-col gap-2">
          <button className="flex items-center gap-3 text-blue-600 font-semibold bg-blue-100 px-3 py-2 rounded-lg">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#60a5fa"/></svg>
            Dashboard
          </button>
          <button className="flex items-center gap-3 text-gray-700 px-3 py-2 rounded-lg hover:bg-blue-50">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" fill="#cbd5e1"/></svg>
            Orders
          </button>
          <button className="flex items-center gap-3 text-gray-700 px-3 py-2 rounded-lg hover:bg-blue-50">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="2" fill="#cbd5e1"/></svg>
            Products
          </button>
          <button className="flex items-center gap-3 text-gray-700 px-3 py-2 rounded-lg hover:bg-blue-50">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#cbd5e1"/></svg>
            Customers
          </button>
          <button className="flex items-center gap-3 text-gray-700 px-3 py-2 rounded-lg hover:bg-blue-50">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24"><path d="M12 2V22" stroke="#cbd5e1" strokeWidth="2"/><path d="M2 12H22" stroke="#cbd5e1" strokeWidth="2"/></svg>
            Analytics
          </button>
          <button className="flex items-center gap-3 text-gray-700 px-3 py-2 rounded-lg hover:bg-blue-50">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24"><rect width="24" height="24" rx="12" fill="#cbd5e1"/></svg>
            Settings
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Top Row: Sales Overview & Notifications */}
          <div className="grid grid-cols-3 gap-6">
            {/* Sales Overview */}
            <div className="col-span-2 bg-white shadow rounded-xl p-6">
              <div className="font-semibold text-lg mb-2">Sales Overview</div>
              <div className="text-gray-400 text-xs mb-4">Last 180 Days</div>
              <Line
                data={salesOverviewData}
                options={{
                  plugins: { legend: { display: false } },
                  scales: {
                    x: { grid: { display: false } },
                    y: { grid: { color: "#f1f5f9" }, beginAtZero: true }
                  }
                }}
                height={90}
              />
            </div>

            {/* Notifications */}
            <div className="bg-white shadow rounded-xl p-6">
              <div className="font-semibold text-lg mb-2">Notifications</div>
              <ul className="text-sm flex flex-col gap-3">
                {notifications.map((noti, i) => (
                  <li key={i} className={`pl-3 border-l-4 ${noti.color}`}>
                    <span className="font-medium">{noti.title}</span>
                    {noti.desc && <div className="text-xs text-gray-400">{noti.desc}</div>}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Second Row: Orders & Quick Stats */}
          <div className="grid grid-cols-3 gap-6">
            {/* Latest Orders */}
            <div className="col-span-2 bg-white shadow rounded-xl p-6">
              <div className="flex justify-between items-center mb-2">
                <div className="font-semibold text-lg">Latest Orders</div>
                <div className="text-gray-400 text-xs">Last 30 Days</div>
              </div>
              <div className="flex items-end mb-6">
                <div className="mr-4 w-44">
                  <Bar data={barOverviewData} options={{ plugins: { legend: { display: false } } }} height={70} />
                </div>
                <div className="text-gray-400 text-xs pl-4 border-l border-gray-100">Sales by Month</div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="text-xs text-gray-400 border-b">
                    <tr>
                      <th className="py-1 pr-2">Order</th>
                      <th className="py-1 pr-2">Customer</th>
                      <th className="py-1 pr-2">Status</th>
                      <th className="py-1 pr-2">Total</th>
                      <th className="py-1">Date</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    {latestOrders.map((o, i) => (
                      <tr key={i} className="border-b last:border-b-0">
                        <td className="py-2">{o.id}</td>
                        <td className="py-2">{o.customer}</td>
                        <td className="py-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${o.statusColor}`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="py-2">{o.total}</td>
                        <td className="py-2">{o.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Quick Stats */}
            <div className="bg-white shadow rounded-xl p-6 flex flex-col gap-6">
              <div className="font-semibold text-lg mb-2">Quick Stats</div>
              <div className="flex flex-col gap-6">
                {quickStats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-16 h-16 relative">
                      <Doughnut data={getDoughnutData(parseFloat(stat.percent), stat.color)} options={doughnutOptions(stat.percent)} />
                      <span className="absolute inset-0 flex items-center justify-center text-base font-semibold">{stat.value}</span>
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm">{stat.label}</div>
                      <div className="text-xs text-gray-400">{stat.sublabel}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
