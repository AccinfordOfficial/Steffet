import React, { useState, useMemo } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Bell, Search } from "lucide-react";

const notifications = [
  { id: 1, message: "New user registered: John Doe", date: "2024-06-28" },
  { id: 2, message: "Payment received from TechCorp", date: "2024-06-27" },
  { id: 3, message: "Job posted: Senior React Developer", date: "2024-06-27" },
  { id: 4, message: "User upgraded to premium: Jane Smith", date: "2024-06-26" },
  { id: 5, message: "Company profile updated: DesignHub", date: "2024-06-26" },
  { id: 6, message: "Job closed: UI/UX Designer", date: "2024-06-25" },
  { id: 7, message: "New payment pending from AppNest", date: "2024-06-25" },
  { id: 8, message: "User feedback received", date: "2024-06-24" },
  { id: 9, message: "Job posted: Backend Developer", date: "2024-06-24" },
  { id: 10, message: "New user registered: Priya Patel", date: "2024-06-23" },
  { id: 11, message: "Payment received from CloudNet", date: "2024-06-23" },
  { id: 12, message: "Job posted: QA Tester", date: "2024-06-22" },
  { id: 13, message: "Company profile updated: PixelWorks", date: "2024-06-22" },
  { id: 14, message: "Job closed: Product Manager", date: "2024-06-21" },
  { id: 15, message: "New user registered: Amit Kumar", date: "2024-06-21" },
  { id: 16, message: "Payment received from DBMasters", date: "2024-06-20" },
  { id: 17, message: "Job posted: DevOps Engineer", date: "2024-06-20" },
  { id: 18, message: "User upgraded to premium: Ravi Singh", date: "2024-06-19" },
  { id: 19, message: "Company profile updated: BuildSync", date: "2024-06-19" },
  { id: 20, message: "Job closed: Technical Writer", date: "2024-06-18" },
  { id: 21, message: "New payment pending from MobilityX", date: "2024-06-18" },
  { id: 22, message: "User feedback received", date: "2024-06-17" },
  { id: 23, message: "Job posted: System Analyst", date: "2024-06-17" },
  { id: 24, message: "New user registered: Sneha Reddy", date: "2024-06-16" },
  { id: 25, message: "Payment received from SecureTech", date: "2024-06-16" },
  { id: 26, message: "Job posted: Full Stack Developer", date: "2024-06-15" },
  { id: 27, message: "Company profile updated: StackNova", date: "2024-06-15" },
  { id: 28, message: "Job closed: Database Administrator", date: "2024-06-14" },
  { id: 29, message: "New user registered: Chris Evans", date: "2024-06-14" },
  { id: 30, message: "Payment received from RankBoost", date: "2024-06-13" },
  { id: 31, message: "Job posted: AI/ML Engineer", date: "2024-06-13" },
  { id: 32, message: "User upgraded to premium: Anjali Sharma", date: "2024-06-12" },
];

const PAGE_SIZE = 10;

const Notifications = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Filter notifications by message
  const filteredNotifications = useMemo(() => {
    return notifications.filter(n =>
      n.message.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // Pagination
  const totalPages = Math.ceil(filteredNotifications.length / PAGE_SIZE);
  const paginatedNotifications = filteredNotifications.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Handle page change
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  // Reset to page 1 on search
  React.useEffect(() => {
    setPage(1);
  }, [search]);

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white mb-8">Notifications</h1>
        <div className="flex justify-end mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search notifications..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0] placeholder-gray-400"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="max-h-[420px] overflow-y-auto">
            {paginatedNotifications.length === 0 ? (
              <div className="text-center text-gray-400 py-8">No notifications found.</div>
            ) : (
              paginatedNotifications.map(n => (
                <div key={n.id} className="flex items-center justify-between p-4 bg-white/10 rounded-lg mb-3">
                  <div className="flex items-center">
                    <Bell className="text-[#038ee0] mr-3" />
                    <span className="text-white">{n.message}</span>
                  </div>
                  <span className="text-gray-400 text-xs">{n.date}</span>
                </div>
              ))
            )}
          </div>
          {/* Pagination */}
          <div className="flex justify-between items-center px-4 py-3 bg-[#181c24] border-t border-white/10 mt-2">
            <span className="text-gray-400 text-sm">
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className={`px-3 py-1 rounded ${page === 1 ? "bg-gray-700 text-gray-400 cursor-not-allowed" : "bg-[#038ee0] text-white hover:bg-[#026aa3]"}`}
              >
                Prev
              </button>
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className={`px-3 py-1 rounded ${page === totalPages ? "bg-gray-700 text-gray-400 cursor-not-allowed" : "bg-[#038ee0] text-white hover:bg-[#026aa3]"}`}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Notifications;