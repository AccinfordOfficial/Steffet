import React, { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Settings as SettingsIcon, User, Bell, Lock, Shield } from "lucide-react";

const NAV_OPTIONS = [
  { key: "admin", label: "Admin Preferences", icon: <SettingsIcon size={18} /> },
  { key: "profile", label: "Profile Settings", icon: <User size={18} /> },
  { key: "notifications", label: "Notification Settings", icon: <Bell size={18} /> },
  { key: "security", label: "Security", icon: <Shield size={18} /> },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("admin");

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white mb-8">Settings</h1>
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Navbar */}
          <nav className="md:w-1/4">
            <ul className="space-y-2">
              {NAV_OPTIONS.map(opt => (
                <li key={opt.key}>
                  <button
                    className={`flex items-center w-full px-4 py-2 rounded-lg transition ${
                      activeTab === opt.key
                        ? "bg-[#038ee0] text-white"
                        : "bg-white/10 text-gray-300 hover:bg-[#181c24]"
                    }`}
                    onClick={() => setActiveTab(opt.key)}
                  >
                    {opt.icon}
                    <span className="ml-2">{opt.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          {/* Settings Content */}
          <div className="flex-1 bg-white/5 rounded-xl p-6">
            {activeTab === "admin" && (
              <>
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <SettingsIcon className="mr-2" /> Admin Preferences
                </h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-300 mb-2">Admin Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 rounded bg-white/10 text-white"
                      value="admin@steffett.com"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Change Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 rounded bg-white/10 text-white"
                      placeholder="New password"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg"
                  >
                    Save Changes
                  </button>
                </form>
              </>
            )}
            {activeTab === "profile" && (
              <>
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <User className="mr-2" /> Profile Settings
                </h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 rounded bg-white/10 text-white"
                      placeholder="Admin Name"
                      defaultValue="Admin"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-2 rounded bg-white/10 text-white"
                      placeholder="Phone Number"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg"
                  >
                    Update Profile
                  </button>
                </form>
              </>
            )}
            {activeTab === "notifications" && (
              <>
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Bell className="mr-2" /> Notification Settings
                </h2>
                <form className="space-y-6">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="emailNotif"
                      className="mr-2"
                      defaultChecked
                    />
                    <label htmlFor="emailNotif" className="text-gray-300">
                      Email Notifications
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="smsNotif"
                      className="mr-2"
                    />
                    <label htmlFor="smsNotif" className="text-gray-300">
                      SMS Notifications
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg"
                  >
                    Save Preferences
                  </button>
                </form>
              </>
            )}
            {activeTab === "security" && (
              <>
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Shield className="mr-2" /> Security
                </h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-300 mb-2">Two-Factor Authentication</label>
                    <select className="w-full px-4 py-2 rounded bg-black text-white">
                    <option>Disabled</option>
                    <option>Enabled</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Login Alerts</label>
                    <select className="w-full px-4 py-2 rounded bg-black text-white">
                    <option>Only on new device</option>
                    <option>Every login</option>
                    <option>Never</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg"
                  >
                    Update Security
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Settings;