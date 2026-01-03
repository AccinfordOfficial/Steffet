import React, { useState, useMemo } from "react";
import AdminLayout from "@/components/AdminLayout";
import { FaWhatsapp, FaTelegramPlane, FaEnvelope } from "react-icons/fa";
import { DollarSign, Search, X } from "lucide-react";

// Replace with your logo path
import logo from "/lovable-uploads/af277420-4b7f-4ca6-b0f2-1a3175828b8d.png";

const payments = [
  { id: 1, company: "TechCorp", amount: "₹10,000", date: "2024-06-01", status: "Completed" },
  { id: 2, company: "DesignHub", amount: "₹8,000", date: "2024-05-28", status: "Pending" },
  { id: 3, company: "CloudNet", amount: "₹12,500", date: "2024-06-03", status: "Completed" },
  { id: 4, company: "PixelWorks", amount: "₹7,200", date: "2024-05-30", status: "Completed" },
  { id: 5, company: "AppNest", amount: "₹9,800", date: "2024-06-05", status: "Pending" },
  { id: 6, company: "InnovateLab", amount: "₹11,000", date: "2024-06-02", status: "Completed" },
  { id: 7, company: "DBMasters", amount: "₹6,500", date: "2024-06-04", status: "Completed" },
  { id: 8, company: "CreativePixel", amount: "₹8,700", date: "2024-05-29", status: "Pending" },
  { id: 9, company: "BuildSync", amount: "₹13,000", date: "2024-06-06", status: "Completed" },
  { id: 10, company: "WebNest", amount: "₹7,900", date: "2024-06-07", status: "Completed" },
  { id: 11, company: "CodeBase", amount: "₹10,500", date: "2024-06-08", status: "Pending" },
  { id: 12, company: "SecureTech", amount: "₹9,200", date: "2024-06-09", status: "Completed" },
  { id: 13, company: "StackNova", amount: "₹11,800", date: "2024-06-10", status: "Completed" },
  { id: 14, company: "NeuroBotics", amount: "₹12,300", date: "2024-06-11", status: "Pending" },
  { id: 15, company: "MobilityX", amount: "₹8,400", date: "2024-06-12", status: "Completed" },
  { id: 16, company: "SupportSphere", amount: "₹7,600", date: "2024-06-13", status: "Completed" },
  { id: 17, company: "RankBoost", amount: "₹9,900", date: "2024-06-14", status: "Pending" },
  { id: 18, company: "AnalyzeNow", amount: "₹10,200", date: "2024-06-15", status: "Completed" },
  { id: 19, company: "Contentify", amount: "₹8,800", date: "2024-06-16", status: "Completed" },
  { id: 20, company: "BrightLayer", amount: "₹7,300", date: "2024-06-17", status: "Pending" },
  { id: 21, company: "NextVision", amount: "₹11,400", date: "2024-06-18", status: "Completed" },
  { id: 22, company: "InfoMatrix", amount: "₹12,100", date: "2024-06-19", status: "Completed" },
  { id: 23, company: "CyberCore", amount: "₹13,500", date: "2024-06-20", status: "Pending" },
  { id: 24, company: "QuickApps", amount: "₹9,700", date: "2024-06-21", status: "Completed" },
  { id: 25, company: "InnoSphere", amount: "₹8,600", date: "2024-06-22", status: "Completed" },
  { id: 26, company: "DevSync", amount: "₹10,900", date: "2024-06-23", status: "Pending" },
  { id: 27, company: "FuturEdge", amount: "₹11,600", date: "2024-06-24", status: "Completed" },
  { id: 28, company: "SmartGrid", amount: "₹7,800", date: "2024-06-25", status: "Completed" },
  { id: 29, company: "ZenoWorks", amount: "₹8,300", date: "2024-06-26", status: "Pending" },
  { id: 30, company: "DataBridge", amount: "₹12,700", date: "2024-06-27", status: "Completed" },
  { id: 31, company: "BrightLayer", amount: "₹7,900", date: "2024-06-28", status: "Completed" },
  { id: 32, company: "TechCorp", amount: "₹10,200", date: "2024-06-29", status: "Pending" },
];

const PAGE_SIZE = 10;

const Payments = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState<null | typeof payments[0]>(null);

  // Filter payments by company name
  const filteredPayments = useMemo(() => {
    return payments.filter(payment =>
      payment.company.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // Pagination
  const totalPages = Math.ceil(filteredPayments.length / PAGE_SIZE);
  const paginatedPayments = filteredPayments.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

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
        <h1 className="text-2xl font-bold text-white mb-8">Payments</h1>
        <div className="flex justify-end mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search company..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0] placeholder-gray-400"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 overflow-x-auto">
          <div className="max-h-[420px] overflow-y-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 border-b border-white/10 bg-[#181c24] sticky top-0 z-10">
                  <th className="py-2">Company</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {paginatedPayments.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-gray-400 py-8">
                      No payments found.
                    </td>
                  </tr>
                ) : (
                  paginatedPayments.map(payment => (
                    <tr key={payment.id} className="border-b border-white/10">
                      <td className="py-2 text-white">{payment.company}</td>
                      <td className="text-gray-300">{payment.amount}</td>
                      <td className="text-gray-400">{payment.date}</td>
                      <td>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${payment.status === "Completed" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                          {payment.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="text-[#038ee0] hover:text-white text-xs"
                          onClick={() => setSelectedPayment(payment)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="flex justify-between items-center px-4 py-3 bg-[#181c24] border-t border-white/10">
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

      {/* Invoice Popup Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-black"
              onClick={() => setSelectedPayment(null)}
            >
              <X size={24} />
            </button>
            <div className="flex items-center mb-6">
              <img src={logo} alt="Logo" className="h-30 w-12 mr-4 rounded" />
              <div>
                <h2 className="text-xl font-bold text-[#038ee0]">Steffett Job Consultant</h2>
                <div className="text-xs text-gray-500">www.steffett.com</div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2 text-[#181c24]">Payment Invoice</h3>
            <div className="mb-4">
              <div className="flex justify-between text-gray-700 mb-1">
                <span>Company:</span>
                <span className="font-semibold">{selectedPayment.company}</span>
              </div>
              <div className="flex justify-between text-gray-700 mb-1">
                <span>Amount:</span>
                <span className="font-semibold">{selectedPayment.amount}</span>
              </div>
              <div className="flex justify-between text-gray-700 mb-1">
                <span>Date:</span>
                <span className="font-semibold">{selectedPayment.date}</span>
              </div>
              <div className="flex justify-between text-gray-700 mb-1">
                <span>Status:</span>
                <span className={`font-semibold ${selectedPayment.status === "Completed" ? "text-green-600" : "text-yellow-600"}`}>
                  {selectedPayment.status}
                </span>
              </div>
              <div className="flex justify-between text-gray-700 mb-1">
                <span>Invoice ID:</span>
                <span className="font-mono">{`INV-${selectedPayment.id.toString().padStart(5, "0")}`}</span>
              </div>
            </div>
            <div className="border-t pt-4 text-xs text-gray-500">
              Thank you for your business.<br />
              For any queries, contact support@steffett.com
            </div>
            {/* Share Button Section */}
            <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <button
                className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-2 rounded-lg font-semibold"
                onClick={() => setSelectedPayment(null)}
              >
                Close
              </button>
              <div className="flex gap-3 items-center">
                <span className="text-gray-700 font-semibold">Share:</span>
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Invoice from Steffett Job Consultant\nCompany: ${selectedPayment.company}\nAmount: ${selectedPayment.amount}\nDate: ${selectedPayment.date}\nStatus: ${selectedPayment.status}\nInvoice ID: INV-${selectedPayment.id
                      .toString()
                      .padStart(5, "0")}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Share on WhatsApp"
                  className="text-green-500 hover:text-green-700 text-xl"
                >
                  <FaWhatsapp />
                </a>
                {/* Telegram */}
                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(
                    "https://www.steffett.com"
                  )}&text=${encodeURIComponent(
                    `Invoice from Steffett Job Consultant\nCompany: ${selectedPayment.company}\nAmount: ${selectedPayment.amount}\nDate: ${selectedPayment.date}\nStatus: ${selectedPayment.status}\nInvoice ID: INV-${selectedPayment.id
                      .toString()
                      .padStart(5, "0")}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Share on Telegram"
                  className="text-blue-500 hover:text-blue-700 text-xl"
                >
                  <FaTelegramPlane />
                </a>
                {/* Gmail */}
                <a
                  href={`mailto:?subject=Invoice from Steffett Job Consultant&body=${encodeURIComponent(
                    `Company: ${selectedPayment.company}\nAmount: ${selectedPayment.amount}\nDate: ${selectedPayment.date}\nStatus: ${selectedPayment.status}\nInvoice ID: INV-${selectedPayment.id
                      .toString()
                      .padStart(5, "0")}\n\nThank you for your business.\nwww.steffett.com`
                  )}`}
                  title="Share via Email"
                  className="text-red-500 hover:text-red-700 text-xl"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Payments;