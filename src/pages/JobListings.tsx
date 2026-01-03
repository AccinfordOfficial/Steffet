import React, { useState, useMemo } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Briefcase, Plus, Search, X } from "lucide-react";

const initialJobs = [
  { id: 1, title: "Senior React Developer", company: "TechCorp", status: "Active", posted: "2024-06-01" },
  { id: 2, title: "UI/UX Designer", company: "DesignHub", status: "Closed", posted: "2024-05-20" },
  { id: 3, title: "Product Manager", company: "InnovateLab", status: "Active", posted: "2024-05-15" },
  { id: 4, title: "Backend Developer", company: "CodeBase", status: "Active", posted: "2024-06-10" },
  { id: 5, title: "Frontend Engineer", company: "PixelWorks", status: "Closed", posted: "2024-05-28" },
  { id: 6, title: "QA Tester", company: "QualitySoft", status: "Active", posted: "2024-06-05" },
  { id: 7, title: "DevOps Engineer", company: "CloudNet", status: "Active", posted: "2024-06-11" },
  { id: 8, title: "Technical Writer", company: "DocuWorld", status: "Closed", posted: "2024-04-30" },
  { id: 9, title: "Flutter Developer", company: "AppNest", status: "Active", posted: "2024-06-08" },
  { id: 10, title: "System Analyst", company: "DataBridge", status: "Closed", posted: "2024-05-12" },
  { id: 11, title: "Full Stack Developer", company: "StackNova", status: "Active", posted: "2024-06-02" },
  { id: 12, title: "Database Administrator", company: "DBMasters", status: "Active", posted: "2024-06-04" },
  { id: 13, title: "Cybersecurity Analyst", company: "SecureTech", status: "Closed", posted: "2024-05-18" },
  { id: 14, title: "AI/ML Engineer", company: "NeuroBotics", status: "Active", posted: "2024-06-07" },
  { id: 15, title: "Graphic Designer", company: "CreativePixel", status: "Active", posted: "2024-06-09" },
  { id: 16, title: "Network Engineer", company: "NetMatrix", status: "Closed", posted: "2024-05-21" },
  { id: 17, title: "Technical Support Engineer", company: "SupportSphere", status: "Active", posted: "2024-06-03" },
  { id: 18, title: "Project Coordinator", company: "BuildSync", status: "Closed", posted: "2024-05-29" },
  { id: 19, title: "WordPress Developer", company: "WebNest", status: "Active", posted: "2024-06-06" },
  { id: 20, title: "Mobile App Developer", company: "MobilityX", status: "Active", posted: "2024-06-12" },
  { id: 21, title: "Business Analyst", company: "AnalyzeNow", status: "Active", posted: "2024-06-01" },
  { id: 22, title: "Content Strategist", company: "Contentify", status: "Closed", posted: "2024-05-25" },
  { id: 23, title: "SEO Specialist", company: "RankBoost", status: "Active", posted: "2024-06-13" },
];

const PAGE_SIZE = 15;

const JobListings = () => {
  const [jobs, setJobs] = useState(initialJobs);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState<null | typeof jobs[0]>(null);
  const [showNewJobModal, setShowNewJobModal] = useState(false);
  const [newJob, setNewJob] = useState({
    title: "",
    company: "",
    status: "Active",
    posted: new Date().toISOString().slice(0, 10),
  });

  // Filter jobs by search
  const filteredJobs = useMemo(() => {
    return jobs.filter(job =>
      job.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, jobs]);

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / PAGE_SIZE);
  const paginatedJobs = filteredJobs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Handle page change
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  // Reset to page 1 on search
  React.useEffect(() => {
    setPage(1);
  }, [search]);

  // Handle new job input change
  const handleNewJobChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setNewJob({
      ...newJob,
      [e.target.name]: e.target.value,
    });
  };

  // Handle new job submit
  const handleNewJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title.trim() || !newJob.company.trim()) return;
    setJobs([
      { id: jobs.length + 1, ...newJob },
      ...jobs,
    ]);
    setShowNewJobModal(false);
    setNewJob({
      title: "",
      company: "",
      status: "Active",
      posted: new Date().toISOString().slice(0, 10),
    });
    setPage(1);
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-white">Job Listings</h1>
          <div className="flex gap-2 items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Search job title..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0] placeholder-gray-400"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
            <button
              className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg flex items-center"
              onClick={() => setShowNewJobModal(true)}
            >
              <Plus className="mr-2" size={18} /> Post New Job
            </button>
          </div>
        </div>
        <div className="bg-white/5 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <div className="max-h-[420px] overflow-y-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 border-b border-white/10 bg-[#181c24] sticky top-0 z-10">
                    <th className="py-2 px-4">Title</th>
                    <th className="px-4">Company</th>
                    <th className="px-4">Status</th>
                    <th className="px-4">Posted</th>
                    <th className="px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedJobs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center text-gray-400 py-8">
                        No jobs found.
                      </td>
                    </tr>
                  ) : (
                    paginatedJobs.map(job => (
                      <tr key={job.id} className="border-b border-white/10">
                        <td className="py-2 px-4 text-white">{job.title}</td>
                        <td className="px-4 text-gray-300">{job.company}</td>
                        <td className="px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${job.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                            {job.status}
                          </span>
                        </td>
                        <td className="px-4 text-gray-400">{job.posted}</td>
                        <td className="px-4">
                          <button
                            className="text-[#038ee0] hover:text-white text-xs"
                            onClick={() => setSelectedJob(job)}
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

      {/* View Job Popup Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-[#181c24] rounded-xl shadow-2xl p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setSelectedJob(null)}
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-white mb-4">{selectedJob.title}</h2>
            <div className="mb-2">
              <span className="text-gray-400">Company: </span>
              <span className="text-white">{selectedJob.company}</span>
            </div>
            <div className="mb-2">
              <span className="text-gray-400">Status: </span>
              <span className={`font-semibold ${selectedJob.status === "Active" ? "text-green-400" : "text-red-400"}`}>
                {selectedJob.status}
              </span>
            </div>
            <div className="mb-2">
              <span className="text-gray-400">Posted: </span>
              <span className="text-white">{selectedJob.posted}</span>
            </div>
            <div className="mt-6">
              <button
                className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-2 rounded-lg"
                onClick={() => setSelectedJob(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Job Popup Modal */}
      {showNewJobModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-[#181c24] rounded-xl shadow-2xl p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setShowNewJobModal(false)}
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-white mb-6">Post New Job</h2>
            <form onSubmit={handleNewJobSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-300 mb-2">Job Title *</label>
                <input
                  type="text"
                  name="title"
                  value={newJob.title}
                  onChange={handleNewJobChange}
                  required
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                  placeholder="Enter job title"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Company *</label>
                <input
                  type="text"
                  name="company"
                  value={newJob.company}
                  onChange={handleNewJobChange}
                  required
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                  placeholder="Enter company name"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Status *</label>
                <select
                  name="status"
                  value={newJob.status}
                  onChange={handleNewJobChange}
                  className="w-full px-4 py-2 rounded bg-black text-white"
                >
                  <option value="Active">Active</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Posted Date *</label>
                <input
                  type="date"
                  name="posted"
                  value={newJob.posted}
                  onChange={handleNewJobChange}
                  required
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-2 rounded-lg font-semibold"
              >
                Add New Job
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default JobListings;