import React from "react";
import AdminLayout from "@/components/AdminLayout";
import { TrendingUp } from "lucide-react";
// Import chart.js and react-chartjs-2
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

// Example data for charts
const userTypeData = {
  labels: ["Employees", "Employers"],
  datasets: [
    {
      label: "User Types",
      data: [1800, 747],
      backgroundColor: ["#038ee0", "#fbbf24"],
      borderWidth: 1,
    },
  ],
};

const jobsStatusData = {
  labels: ["Active", "Closed"],
  datasets: [
    {
      label: "Jobs",
      data: [1234, 432],
      backgroundColor: ["#22c55e", "#ef4444"],
      borderWidth: 1,
    },
  ],
};

const revenueBarData = {
  labels: [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ],
  datasets: [
    {
      label: "Monthly Revenue (₹)",
      data: [32000, 35000, 37000, 40000, 42000, 45678, 47000, 48000, 49000, 50000, 52000, 54000],
      backgroundColor: "#038ee0",
      borderRadius: 8,
    },
  ],
};

const barOptions = {
  responsive: true,
  plugins: {
    legend: { display: false },
    title: { display: true, text: "Monthly Revenue (₹)", color: "#fff", font: { size: 18 } },
  },
  scales: {
    x: { ticks: { color: "#fff" }, grid: { color: "#333" } },
    y: { ticks: { color: "#fff" }, grid: { color: "#333" } },
  },
};

const pieOptions = {
  plugins: {
    legend: { labels: { color: "#fff", font: { size: 14 } } },
  },
};

const Reports = () => (
  <AdminLayout>
    <div className="p-6">
      <h1 className="text-2xl font-bold text-white mb-8">Reports & Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white/5 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">User Types Distribution</h2>
          <Pie data={userTypeData} options={pieOptions} />
        </div>
        <div className="bg-white/5 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Jobs Status</h2>
          <Pie data={jobsStatusData} options={pieOptions} />
        </div>
      </div>
      <div className="bg-white/5 rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Monthly Revenue</h2>
        <Bar data={revenueBarData} options={barOptions} height={120} />
      </div>
      <div className="bg-white/5 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Platform Performance</h2>
        <ul className="text-gray-300 space-y-2">
          <li>Total Users: <span className="text-white font-bold">2,547</span></li>
          <li>Active Jobs: <span className="text-white font-bold">1,234</span></li>
          <li>Monthly Revenue: <span className="text-white font-bold">₹45,678</span></li>
        </ul>
        <div className="mt-6 text-gray-400">
          <TrendingUp className="inline-block mr-2 text-[#038ee0]" />
          <span>More detailed analytics coming soon...</span>
        </div>
      </div>
    </div>
  </AdminLayout>
);

export default Reports;