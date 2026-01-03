import React, { useState, useMemo } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Users, Plus, Search, X } from "lucide-react";

const initialUsers = [
  { id: 1, name: "John Doe", email: "john@example.com", type: "Employee", joined: "2024-01-15" },
  { id: 2, name: "Jane Smith", email: "jane@company.com", type: "Employer", joined: "2024-01-14" },
  { id: 3, name: "Mike Johnson", email: "mike@company.com", type: "Employee", joined: "2024-01-13" },
  { id: 4, name: "Sarah Wilson", email: "sarah@startup.com", type: "Employer", joined: "2024-01-12" },
  { id: 5, name: "David Brown", email: "david@example.com", type: "Employee", joined: "2024-01-11" },
  { id: 6, name: "Priya Patel", email: "priya@company.com", type: "Employer", joined: "2024-01-10" },
  { id: 7, name: "Amit Kumar", email: "amit@company.com", type: "Employee", joined: "2024-01-09" },
  { id: 8, name: "Emily Clark", email: "emily@startup.com", type: "Employer", joined: "2024-01-08" },
  { id: 9, name: "Ravi Singh", email: "ravi@example.com", type: "Employee", joined: "2024-01-07" },
  { id: 10, name: "Sneha Reddy", email: "sneha@company.com", type: "Employer", joined: "2024-01-06" },
  { id: 11, name: "Chris Evans", email: "chris@company.com", type: "Employee", joined: "2024-01-05" },
  { id: 12, name: "Anjali Sharma", email: "anjali@startup.com", type: "Employer", joined: "2024-01-04" },
];

const PAGE_SIZE = 8;

const UsersManagement = () => {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<null | typeof users[0]>(null);
  const [showNewUserModal, setShowNewUserModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    type: "Employee",
    joined: new Date().toISOString().slice(0, 10),
  });

  // Filter users by search
  const filteredUsers = useMemo(() => {
    return users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, users]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / PAGE_SIZE);
  const paginatedUsers = filteredUsers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Handle page change
  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  // Reset to page 1 on search
  React.useEffect(() => {
    setPage(1);
  }, [search]);

  // Handle new user input change
  const handleNewUserChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value,
    });
  };

  // Handle new user submit
  const handleNewUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name.trim() || !newUser.email.trim()) return;
    setUsers([
      { id: users.length + 1, ...newUser },
      ...users,
    ]);
    setShowNewUserModal(false);
    setNewUser({
      name: "",
      email: "",
      type: "Employee",
      joined: new Date().toISOString().slice(0, 10),
    });
    setPage(1);
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-white">Users Management</h1>
          <div className="flex gap-2 items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Search user name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0] placeholder-gray-400"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
            <button
              className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg flex items-center"
              onClick={() => setShowNewUserModal(true)}
            >
              <Plus className="mr-2" size={18} /> Add New User
            </button>
          </div>
        </div>
        <div className="bg-white/5 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <div className="max-h-[420px] overflow-y-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 border-b border-white/10 bg-[#181c24] sticky top-0 z-10">
                    <th className="py-2 px-4">Name</th>
                    <th className="px-4">Email</th>
                    <th className="px-4">Type</th>
                    <th className="px-4">Joined</th>
                    <th className="px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center text-gray-400 py-8">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    paginatedUsers.map(user => (
                      <tr key={user.id} className="border-b border-white/10">
                        <td className="py-2 px-4 text-white">{user.name}</td>
                        <td className="px-4 text-gray-300">{user.email}</td>
                        <td className="px-4 text-blue-400">{user.type}</td>
                        <td className="px-4 text-gray-400">{user.joined}</td>
                        <td className="px-4">
                          <button
                            className="text-[#038ee0] hover:text-white text-xs"
                            onClick={() => setSelectedUser(user)}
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

      {/* View User Popup Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-[#181c24] rounded-xl shadow-2xl p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setSelectedUser(null)}
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-white mb-4">{selectedUser.name}</h2>
            <div className="mb-2">
              <span className="text-gray-400">Email: </span>
              <span className="text-white">{selectedUser.email}</span>
            </div>
            <div className="mb-2">
              <span className="text-gray-400">Type: </span>
              <span className="text-blue-400">{selectedUser.type}</span>
            </div>
            <div className="mb-2">
              <span className="text-gray-400">Joined: </span>
              <span className="text-white">{selectedUser.joined}</span>
            </div>
            <div className="mt-6">
              <button
                className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-2 rounded-lg"
                onClick={() => setSelectedUser(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New User Popup Modal */}
      {showNewUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-[#181c24] rounded-xl shadow-2xl p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setShowNewUserModal(false)}
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-white mb-6">Add New User</h2>
            <form onSubmit={handleNewUserSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-300 mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={newUser.name}
                  onChange={handleNewUserChange}
                  required
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                  placeholder="Enter user name"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={newUser.email}
                  onChange={handleNewUserChange}
                  required
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                  placeholder="Enter user email"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Type *</label>
                <select
                  name="type"
                  value={newUser.type}
                  onChange={handleNewUserChange}
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                >
                  <option value="Employee">Employee</option>
                  <option value="Employer">Employer</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Joined Date *</label>
                <input
                  type="date"
                  name="joined"
                  value={newUser.joined}
                  onChange={handleNewUserChange}
                  required
                  className="w-full px-4 py-2 rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#038ee0]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-2 rounded-lg font-semibold"
              >
                Add New User
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default UsersManagement;