
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';
import { Users, Briefcase, Building, DollarSign, TrendingUp, Eye, Calendar, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (!adminToken) {
      navigate('/admin');
    }
  }, [navigate]);

  const stats = [
    {
      title: 'Total Users',
      value: '2,547',
      change: '+12%',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Jobs',
      value: '1,234',
      change: '+8%',
      icon: Briefcase,
      color: 'bg-green-500'
    },
    {
      title: 'Companies',
      value: '856',
      change: '+15%',
      icon: Building,
      color: 'bg-purple-500'
    },
    {
      title: 'Monthly Revenue',
      value: '₹45,678',
      change: '+22%',
      icon: DollarSign,
      color: 'bg-yellow-500'
    }
  ];

  const recentJobs = [
    { id: 1, title: 'Senior React Developer', company: 'TechCorp', status: 'Active', applicants: 45 },
    { id: 2, title: 'UI/UX Designer', company: 'DesignHub', status: 'Active', applicants: 32 },
    { id: 3, title: 'Product Manager', company: 'InnovateLab', status: 'Pending', applicants: 28 },
    { id: 4, title: 'DevOps Engineer', company: 'CloudTech', status: 'Active', applicants: 51 },
    { id: 5, title: 'Data Scientist', company: 'DataVision', status: 'Active', applicants: 38 }
  ];

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', type: 'Employee', joinDate: '2024-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@company.com', type: 'Employer', joinDate: '2024-01-14' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', type: 'Employee', joinDate: '2024-01-13' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@startup.com', type: 'Employer', joinDate: '2024-01-12' },
    { id: 5, name: 'David Brown', email: 'david@example.com', type: 'Employee', joinDate: '2024-01-11' }
  ];

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
          <p className="text-gray-400">Welcome back! Here's what's happening with your platform.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="glass-effect p-6 rounded-2xl border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-green-400 text-sm font-medium">{stat.change}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-gray-400 text-sm">{stat.title}</p>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Jobs */}
          <div className="glass-effect p-6 rounded-2xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Recent Job Posts</h2>
              <button className="text-[#038ee0] hover:text-white transition-colors text-sm">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentJobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{job.title}</h3>
                    <p className="text-gray-400 text-sm">{job.company}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-400">Applicants</p>
                      <p className="text-white font-medium">{job.applicants}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      job.status === 'Active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Users */}
          <div className="glass-effect p-6 rounded-2xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Recent Users</h2>
              <button className="text-[#038ee0] hover:text-white transition-colors text-sm">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[#038ee0] rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{user.name}</h3>
                      <p className="text-gray-400 text-sm">{user.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-medium mb-1 ${
                      user.type === 'Employer' ? 'text-purple-400' : 'text-blue-400'
                    }`}>
                      {user.type}
                    </p>
                    <p className="text-gray-400 text-xs">{user.joinDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-effect p-6 rounded-2xl border border-white/20 text-center">
            <Briefcase className="w-12 h-12 text-[#038ee0] mx-auto mb-4" />
            <h3 className="text-white font-bold mb-2">Post New Job</h3>
            <p className="text-gray-400 text-sm mb-4">Add a new job posting to the platform</p>
            <button className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg transition-colors">
              Create Job
            </button>
          </div>

          <div className="glass-effect p-6 rounded-2xl border border-white/20 text-center">
            <Users className="w-12 h-12 text-[#038ee0] mx-auto mb-4" />
            <h3 className="text-white font-bold mb-2">Manage Users</h3>
            <p className="text-gray-400 text-sm mb-4">View and manage all platform users</p>
            <button className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg transition-colors">
              View Users
            </button>
          </div>

          <div className="glass-effect p-6 rounded-2xl border border-white/20 text-center">
            <TrendingUp className="w-12 h-12 text-[#038ee0] mx-auto mb-4" />
            <h3 className="text-white font-bold mb-2">View Reports</h3>
            <p className="text-gray-400 text-sm mb-4">Analyze platform performance metrics</p>
            <button className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-2 rounded-lg transition-colors">
              View Reports
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
