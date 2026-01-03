import React, { useState, useMemo } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Building, Plus, Search, X } from "lucide-react";

const initialCompanies = [
  { id: 1, name: "TechCorp", jobs: 12, location: "Hyderabad" },
  { id: 2, name: "DesignHub", jobs: 8, location: "Bangalore" },
  { id: 3, name: "CloudNet", jobs: 5, location: "Chennai" },
  { id: 4, name: "PixelWorks", jobs: 7, location: "Pune" },
  { id: 5, name: "AppNest", jobs: 9, location: "Delhi" },
  { id: 6, name: "InnovateLab", jobs: 4, location: "Mumbai" },
  { id: 7, name: "DBMasters", jobs: 6, location: "Hyderabad" },
  { id: 8, name: "CreativePixel", jobs: 3, location: "Bangalore" },
  { id: 9, name: "BuildSync", jobs: 2, location: "Chennai" },
  { id: 10, name: "WebNest", jobs: 5, location: "Pune" },
  { id: 11, name: "CodeBase", jobs: 11, location: "Hyderabad" },
  { id: 12, name: "SecureTech", jobs: 7, location: "Delhi" },
  { id: 13, name: "StackNova", jobs: 8, location: "Bangalore" },
  { id: 14, name: "NeuroBotics", jobs: 6, location: "Chennai" },
  { id: 15, name: "MobilityX", jobs: 5, location: "Mumbai" },
  { id: 16, name: "SupportSphere", jobs: 4, location: "Hyderabad" },
  { id: 17, name: "RankBoost", jobs: 9, location: "Pune" },
  { id: 18, name: "AnalyzeNow", jobs: 3, location: "Bangalore" },
  { id: 19, name: "Contentify", jobs: 6, location: "Delhi" },
  { id: 20, name: "BrightLayer", jobs: 2, location: "Chennai" },
  { id: 21, name: "NextVision", jobs: 5, location: "Kolkata" },
  { id: 22, name: "InfoMatrix", jobs: 7, location: "Ahmedabad" },
  { id: 23, name: "CyberCore", jobs: 10, location: "Hyderabad" },
  { id: 24, name: "QuickApps", jobs: 6, location: "Noida" },
  { id: 25, name: "InnoSphere", jobs: 4, location: "Mumbai" },
  { id: 26, name: "DevSync", jobs: 3, location: "Pune" },
  { id: 27, name: "FuturEdge", jobs: 8, location: "Delhi" },
  { id: 28, name: "SmartGrid", jobs: 5, location: "Bangalore" },
  { id: 29, name: "ZenoWorks", jobs: 2, location: "Chennai" },
  { id: 30, name: "DataBridge", jobs: 6, location: "Hyderabad" },
];


const PAGE_SIZE = 15;

const Companies = () => {
  const [companies, setCompanies] = useState(initialCompanies);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedCompany, setSelectedCompany] = useState<null | typeof companies[0]>(null);
  const [showNewCompanyModal, setShowNewCompanyModal] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: "",
    jobs: "",
    location: "",
  });

  // Filter companies by search
  const filteredCompanies = useMemo(() => {
    return companies.filter(company =>
      company.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, companies]);

  // Pagination
  const totalPages = Math.ceil(filteredCompanies.length / PAGE_SIZE);
  const paginatedCompanies = filteredCompanies.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Handle page change
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  // Reset to page 1 on search
  React.useEffect(() => {
    setPage(1);
  }, [search]);

  // Handle new company input change
  const handleNewCompanyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewCompany({
      ...newCompany,
      [e.target.name]: e.target.value,
    });
  };

  // Handle new company submit
  const handleNewCompanySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.name.trim() || !newCompany.jobs.trim() || !newCompany.location.trim()) return;
    setCompanies([
      { id: companies.length + 1, name: newCompany.name, jobs: Number(newCompany.jobs), location: newCompany.location },
      ...companies,
    ]);
    setShowNewCompanyModal(false);
    setNewCompany({
      name: "",
      jobs: "",
      location: "",
    });
    setPage(1);
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-white">Companies</h1>
          <div className="flex gap-2 items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Search company name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0] placeholder-gray-400"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
            <button
              className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg flex items-center"
              onClick={() => setShowNewCompanyModal(true)}
            >
              <Plus className="mr-2" size={18} /> Add Company
            </button>
          </div>
        </div>
        <div className="bg-white/5 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <div className="max-h-[420px] overflow-y-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 border-b border-white/10 bg-[#181c24] sticky top-0 z-10">
                    <th className="py-2 px-4">Company</th>
                    <th className="px-4">Jobs Posted</th>
                    <th className="px-4">Location</th>
                    <th className="px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedCompanies.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center text-gray-400 py-8">
                        No companies found.
                      </td>
                    </tr>
                  ) : (
                    paginatedCompanies.map(company => (
                      <tr key={company.id} className="border-b border-white/10">
                        <td className="py-2 px-4 text-white">{company.name}</td>
                        <td className="px-4 text-gray-300">{company.jobs}</td>
                        <td className="px-4 text-gray-400">{company.location}</td>
                        <td className="px-4">
                          <button
                            className="text-[#038ee0] hover:text-white text-xs"
                            onClick={() => setSelectedCompany(company)}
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

      {/* View Company Popup Modal */}
      {selectedCompany && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-[#181c24] rounded-xl shadow-2xl p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setSelectedCompany(null)}
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-white mb-4">{selectedCompany.name}</h2>
            <div className="mb-2">
              <span className="text-gray-400">Jobs Posted: </span>
              <span className="text-white">{selectedCompany.jobs}</span>
            </div>
            <div className="mb-2">
              <span className="text-gray-400">Location: </span>
              <span className="text-white">{selectedCompany.location}</span>
            </div>
            <div className="mt-6">
              <button
                className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-2 rounded-lg"
                onClick={() => setSelectedCompany(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Company Popup Modal */}
      {showNewCompanyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-[#181c24] rounded-xl shadow-2xl p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setShowNewCompanyModal(false)}
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-white mb-6">Add Company</h2>
            <form onSubmit={handleNewCompanySubmit} className="space-y-5">
              <div>
                <label className="block text-gray-300 mb-2">Company Name *</label>
                <input
                  type="text"
                  name="name"
                  value={newCompany.name}
                  onChange={handleNewCompanyChange}
                  required
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                  placeholder="Enter company name"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Jobs Posted *</label>
                <input
                  type="number"
                  name="jobs"
                  value={newCompany.jobs}
                  onChange={handleNewCompanyChange}
                  required
                  min={0}
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                  placeholder="Number of jobs"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Location *</label>
                <input
                  type="text"
                  name="location"
                  value={newCompany.location}
                  onChange={handleNewCompanyChange}
                  required
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                  placeholder="Enter location"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-2 rounded-lg font-semibold"
              >
                Add Company
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Companies;