import React from "react";
import { DollarSign, Users, ShoppingCart, Eye } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

/* DATA */
const receent = [
  {
    id: "001",
    customer: "Muhammad Maqbool",
    product: "core i 5 7th gen",
    status: "completed",
    date: "20-4-2026"
  },
  {
    id: "002",
    customer: "Muhammad Maqbool",
    product: "core i 5 7th gen",
    status: "completed",
    date: "20-4-2026"
  },
  {
    id: "003",
    customer: "Muhammad Maqbool",
    product: "core i 5 7th gen",
    status: "completed",
    date: "20-4-2026"
  },
];

/* BAR DATA */
const barData = [
  { name: "Jan", revenue: 4000, expense: 2400 },
  { name: "Feb", revenue: 3000, expense: 1398 },
  { name: "Mar", revenue: 2000, expense: 9800 },
  { name: "Apr", revenue: 2780, expense: 3908 },
  { name: "May", revenue: 1890, expense: 4800 },
  { name: "Jun", revenue: 2390, expense: 3800 },
  { name: "Jul", revenue: 3490, expense: 4300 },
  { name: "Aug", revenue: 4200, expense: 3200 },
  { name: "Sep", revenue: 5100, expense: 4100 },
  { name: "Oct", revenue: 4600, expense: 3900 },
  { name: "Nov", revenue: 5300, expense: 4200 },
  { name: "Dec", revenue: 6000, expense: 4800 },
];

const pieData = [
  { name: "Electronics", value: 400 },
  { name: "Clothings", value: 300 },
  { name: "Books", value: 300 },
];

const COLORS = ["#6366f1", "#22c55e", "#f97316"];

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6 overflow-y-auto">

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Revenue" value="$124,563" increase="+12.5%" color="bg-green-500" icon={<DollarSign />} />
        <Card title="Active Users" value="8,549" increase="+8.2%" color="bg-blue-500" icon={<Users />} />
        <Card title="Total Orders" value="2,847" increase="+15.3%" color="bg-purple-500" icon={<ShoppingCart />} />
        <Card title="Page Views" value="45,892" increase="-2.1%" color="bg-red-500" icon={<Eye />} />
      </div>

      {/* CHARTS + TABLE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* BAR CHART */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold text-gray-800">Revenue Chart</h2>

            <div className="flex gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#6366f1]"></span>
                Revenue
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#94a3b8]"></span>
                Expenses
              </span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={barData} barGap={8}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" fill="#94a3b8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border flex flex-col items-center">
          <h2 className="font-semibold text-gray-800">Sales by Category</h2>

          <PieChart width={260} height={260}>
            <Tooltip />
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={95}
              paddingAngle={5}
              dataKey="value"
              label
            >
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
          </PieChart>
        </div>

        {/* RECENT ORDERS (FIXED) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border w-full">

          <div className="flex items-center justify-between mb-4">

            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Recent Order
              </h3>
              <p className="text-sm text-slate-500">
                Latest Customer Orders
              </p>
            </div>

            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All
            </button>

          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-full">

              <thead>
                <tr>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600">Order Id</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600">Customer</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600">Product</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-slate-600">Date</th>
                </tr>
              </thead>

              <tbody>
                {receent.map((order, index) => (
                  <tr key={index} className="border-t">

                    <td className="p-4 text-sm text-slate-600">
                      {order.id}
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      {order.customer}
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      {order.product}
                    </td>

                    <td className="p-4 text-sm">
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-600">
                        {order.status}
                      </span>
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      {order.date}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>

      </div>

    </div>
  );
};

/* CARD */
function Card({ title, value, increase, color, icon }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border">

      <div className="flex justify-between mb-3">
        <h3 className="text-gray-500 text-sm">{title}</h3>
        <div className={`p-2 rounded-lg text-white ${color}`}>
          {icon}
        </div>
      </div>

      <h2 className="text-2xl font-bold">{value}</h2>

      <p className={`text-sm ${increase.startsWith("-") ? "text-red-500" : "text-green-500"}`}>
        {increase} vs last month
      </p>

      <div className="mt-3 h-2 bg-gray-100 rounded-full">
        <div className={`h-full ${color}`} style={{ width: "70%" }}></div>
      </div>

    </div>
  );
}

export default Dashboard;