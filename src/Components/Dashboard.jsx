import React, { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Bookmark, MapPin, Home } from "lucide-react";

export default function Dashboard() {
  // 🟢 Dynamic state (replace later with API calls)
  const [stats, setStats] = useState({
    weeklySales: 15000,
    weeklyOrders: 456334,
    visitorsOnline: 955741,
  });

  const [growth, setGrowth] = useState({
    salesGrowth: 60,
    ordersGrowth: -10,
    visitorsGrowth: 5,
  });

  // 🟢 Example chart data (make dynamic from backend)
  const [salesData, setSalesData] = useState([
    { name: "Mon", CHN: 4000, USA: 2400, UK: 2400 },
    { name: "Tue", CHN: 3000, USA: 1398, UK: 2210 },
    { name: "Wed", CHN: 2000, USA: 9800, UK: 2290 },
    { name: "Thu", CHN: 2780, USA: 3908, UK: 2000 },
    { name: "Fri", CHN: 1890, USA: 4800, UK: 2181 },
    { name: "Sat", CHN: 2390, USA: 3800, UK: 2500 },
    { name: "Sun", CHN: 3490, USA: 4300, UK: 2100 },
  ]);

  const [trafficData, setTrafficData] = useState([
    { name: "Search", value: 400 },
    { name: "Social", value: 300 },
    { name: "Direct", value: 300 },
    { name: "Referral", value: 200 },
  ]);

  const COLORS = ["#FF6B6B", "#4F46E5", "#10B981", "#F59E0B"];

  return (
    <div className="p-6 bg-[#f7f6fb] min-h-screen rounded-md">
      {/* 🟣 Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2 p-4">
      {/* <Home className="w-6 h-6 text-blue-500" />
      <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-700">
        Dashboard
      </h1> */}
    </div>

        <span className="text-sm text-gray-500 flex items-center gap-1">
          Overview <span className="text-purple-500 text-lg">ℹ️</span>
        </span>
      </div>

      {/* 🟠 Top Statistic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Weekly Sales */}
        <div className="bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-xl p-6 relative overflow-hidden shadow-md">
          <div className="absolute right-5 top-5 opacity-20 text-5xl">
            <TrendingUp />
          </div>
          <h3 className="text-sm font-medium">Weekly Sales</h3>
          <h2 className="text-3xl font-bold mt-2">
            ${stats.weeklySales.toLocaleString()}
          </h2>
          <p className="text-sm mt-2 opacity-90">
            Increased by {growth.salesGrowth}%
          </p>
        </div>

        {/* Weekly Orders */}
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-xl p-6 relative overflow-hidden shadow-md">
          <div className="absolute right-5 top-5 opacity-20 text-5xl">
            <Bookmark />
          </div>
          <h3 className="text-sm font-medium">Weekly Orders</h3>
          <h2 className="text-3xl font-bold mt-2">
            {stats.weeklyOrders.toLocaleString()}
          </h2>
          <p className="text-sm mt-2 opacity-90">
            {growth.ordersGrowth > 0
              ? `Increased by ${growth.ordersGrowth}%`
              : `Decreased by ${Math.abs(growth.ordersGrowth)}%`}
          </p>
        </div>

        {/* Visitors Online */}
        <div className="bg-gradient-to-r from-teal-400 to-green-500 text-white rounded-xl p-6 relative overflow-hidden shadow-md">
          <div className="absolute right-5 top-5 opacity-20 text-5xl">
            <MapPin />
          </div>
          <h3 className="text-sm font-medium">Visitors Online</h3>
          <h2 className="text-3xl font-bold mt-2">
            {stats.visitorsOnline.toLocaleString()}
          </h2>
          <p className="text-sm mt-2 opacity-90">
            Increased by {growth.visitorsGrowth}%
          </p>
        </div>
      </div>

      {/* 📊 Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Visits And Sales Statistics
          </h3>
          <div className="flex gap-4 mb-4 text-sm font-medium">
            <span className="text-purple-500">● CHN</span>
            <span className="text-pink-500">● USA</span>
            <span className="text-blue-500">● UK</span>
          </div>
          <div className="h-72">
                {/* 
                ✅ Responsive, animated, and modern Bar Chart with gradients and tooltips.
                */}
            <ResponsiveContainer width="100%" height={300}>
            <BarChart
                data={salesData} // your dynamic data array
                margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
            >
                {/* 
                ✅ Define gradient colors once and reuse in each Bar.
                */}
                <defs>
                <linearGradient id="colorCHN" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} /> {/* Purple top */}
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.3} /> {/* Faded bottom */}
                </linearGradient>
                <linearGradient id="colorUSA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ec4899" stopOpacity={0.9} /> {/* Pink top */}
                    <stop offset="100%" stopColor="#ec4899" stopOpacity={0.3} /> {/* Faded bottom */}
                </linearGradient>
                <linearGradient id="colorUK" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} /> {/* Blue top */}
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.3} /> {/* Faded bottom */}
                </linearGradient>
                </defs>

                {/* 
                ✅ Bottom axis (names of regions, months, etc.)
                */}
                <XAxis dataKey="name" stroke="#999" />

                {/* 
                ✅ Tooltip appears on hover.
                */}
                <Tooltip
                contentStyle={{
                    backgroundColor: "#1f2937", // dark background
                    borderRadius: "8px",
                    border: "none",
                    color: "#fff",
                }}
                cursor={{ fill: "rgba(0,0,0,0.05)" }}
                />

                {/* 
                ✅ Animated bars using gradient fill and rounded tops.
                - 'animationDuration' gives smooth motion effect.
                */}
                <Bar
                dataKey="CHN"
                fill="url(#colorCHN)"
                radius={[8, 8, 0, 0]}
                animationDuration={1200}
                />
                <Bar
                dataKey="USA"
                fill="url(#colorUSA)"
                radius={[8, 8, 0, 0]}
                animationDuration={1200}
                />
                <Bar
                dataKey="UK"
                fill="url(#colorUK)"
                radius={[8, 8, 0, 0]}
                animationDuration={1200}
                />
            </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">
            Traffic Sources
          </h3>
          <div className="h-72 flex items-center justify-center">
              {/* 
                ✅ Modern, animated, and responsive Pie Chart with gradient slices and smooth tooltips.
                */}
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    {/* 
                    ✅ Define gradient colors once and reuse across slices.
                    You can modify these colors to match your dashboard theme.
                    */}
                    <defs>
                    <linearGradient id="colorA" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} /> {/* Purple */}
                        <stop offset="100%" stopColor="#a78bfa" stopOpacity={0.6} />
                    </linearGradient>
                    <linearGradient id="colorB" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#ec4899" stopOpacity={0.9} /> {/* Pink */}
                        <stop offset="100%" stopColor="#f472b6" stopOpacity={0.6} />
                    </linearGradient>
                    <linearGradient id="colorC" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} /> {/* Blue */}
                        <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.6} />
                    </linearGradient>
                    <linearGradient id="colorD" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#22c55e" stopOpacity={0.9} /> {/* Green */}
                        <stop offset="100%" stopColor="#86efac" stopOpacity={0.6} />
                    </linearGradient>
                    </defs>

                    {/* 
                    ✅ Pie configuration:
                    - data={trafficData} → dynamic data source.
                    - cx, cy → center position.
                    - outerRadius → size of the pie.
                    - dataKey="value" → determines slice size.
                    - label → displays value labels.
                    */}
                    <Pie
                    data={trafficData} // 🔹 Dynamic area: pass data here from your backend or state
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={60}
                    paddingAngle={3}
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1000}
                    animationEasing="ease-out"
                    label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    >
                    {/* 
                    ✅ Dynamically color each slice using gradient fills.
                    */}
                    {trafficData.map((entry, index) => {
                        const gradientIds = ["url(#colorA)", "url(#colorB)", "url(#colorC)", "url(#colorD)"];
                        return <Cell key={`cell-${index}`} fill={gradientIds[index % gradientIds.length]} />;
                    })}
                    </Pie>

                    {/* 
                    ✅ Tooltip for hover info.
                    */}
                    <Tooltip
                    contentStyle={{
                        backgroundColor: "#white",
                        borderRadius: "8px",
                        border: "none",
                        color: "#fff",
                    }}
                    />
                </PieChart>
                </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
