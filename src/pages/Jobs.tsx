import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import TopBar from '../components/TopBar';
import { Search, MapPin, Clock, DollarSign, Briefcase, Filter, Star, TrendingUp, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Footer from '../components/Footer';
const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const jobs = [{
    id: 1,
    title: 'Senior Full Stack Developer',
    company: 'TechCorp Innovation',
    location: 'Hyderabad, India',
    type: 'Full-time',
    salary: '₹15-25 LPA',
    category: 'technology',
    featured: true,
    posted: '2 days ago',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
    description: 'Join our cutting-edge team to build next-generation web applications...'
  }, {
    id: 2,
    title: 'AI/ML Engineer',
    company: 'DataVision Labs',
    location: 'Bangalore, India',
    type: 'Full-time',
    salary: '₹20-35 LPA',
    category: 'technology',
    featured: true,
    posted: '1 day ago',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Docker'],
    description: 'Lead AI initiatives and develop machine learning models...'
  }, {
    id: 3,
    title: 'Digital Marketing Manager',
    company: 'BrandBoost Agency',
    location: 'Mumbai, India',
    type: 'Full-time',
    salary: '₹8-15 LPA',
    category: 'marketing',
    featured: false,
    posted: '3 days ago',
    skills: ['SEO', 'SEM', 'Social Media', 'Analytics'],
    description: 'Drive digital marketing strategies for global brands...'
  }, {
    id: 4,
    title: 'Product Manager',
    company: 'InnovateTech',
    location: 'Pune, India',
    type: 'Full-time',
    salary: '₹18-28 LPA',
    category: 'management',
    featured: true,
    posted: '1 day ago',
    skills: ['Product Strategy', 'Agile', 'Analytics', 'Leadership'],
    description: 'Lead product development and strategic initiatives...'
  }, {
    id: 5,
    title: 'UX/UI Designer',
    company: 'DesignStudio Pro',
    location: 'Chennai, India',
    type: 'Full-time',
    salary: '₹10-18 LPA',
    category: 'design',
    featured: false,
    posted: '4 days ago',
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    description: 'Create exceptional user experiences for digital products...'
  }, {
    id: 6,
    title: 'DevOps Engineer',
    company: 'CloudTech Solutions',
    location: 'Hyderabad, India',
    type: 'Full-time',
    salary: '₹12-22 LPA',
    category: 'technology',
    featured: false,
    posted: '2 days ago',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins'],
    description: 'Optimize cloud infrastructure and deployment pipelines...'
  }];
  const categories = [{
    id: 'all',
    name: 'All Jobs',
    count: jobs.length
  }, {
    id: 'technology',
    name: 'Technology',
    count: jobs.filter(j => j.category === 'technology').length
  }, {
    id: 'marketing',
    name: 'Marketing',
    count: jobs.filter(j => j.category === 'marketing').length
  }, {
    id: 'management',
    name: 'Management',
    count: jobs.filter(j => j.category === 'management').length
  }, {
    id: 'design',
    name: 'Design',
    count: jobs.filter(j => j.category === 'design').length
  }];
  const experienceLevels = ['Fresher (0-1 years)', 'Junior (1-3 years)', 'Mid-level (3-5 years)', 'Senior (5-8 years)', 'Lead (8+ years)'];
  const locations = ['Hyderabad', 'Bangalore', 'Mumbai', 'Pune', 'Chennai', 'Delhi', 'Noida', 'Gurgaon'];
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || job.company.toLowerCase().includes(searchTerm.toLowerCase()) || job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = !location || job.location.toLowerCase().includes(location.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || job.category === selectedCategory;
    return matchesSearch && matchesLocation && matchesCategory;
  });
  const handleSearch = () => {
    console.log('Searching with:', {
      searchTerm,
      location,
      experience
    });
  };
  return <div className="min-h-screen">
      <TopBar />
      <Navigation />
      
      {/* Modern Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#038ee0]/5 via-transparent to-[#038ee0]/5 my-[20px]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#038ee0]/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#038ee0]/5 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Find your <span className="text-[#038ee0] text-glow">dream job</span> now
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              5 lakh+ jobs for you to explore
            </p>
          </div>

          {/* Modern Search Section */}
          <div className="max-w-6xl mx-auto mb-12 animate-slideInUp">
            <div className="glass-effect p-8 rounded-3xl border border-white/10 shadow-2xl">
              <div className="grid md:grid-cols-4 gap-4">
                {/* Job Search Input */}
                <div className="md:col-span-1 relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <Search size={20} />
                  </div>
                  <input type="text" placeholder="Enter skills / designations / companies" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent" />
                </div>

                {/* Experience Dropdown */}
                <div className="relative">
                  <select value={experience} onChange={e => setExperience(e.target.value)} className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent appearance-none cursor-pointer">
                    <option value="" className="text-gray-800">Select experience</option>
                    {experienceLevels.map(level => <option key={level} value={level} className="text-gray-800">{level}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                </div>

                {/* Location Input */}
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <MapPin size={20} />
                  </div>
                  <input type="text" placeholder="Enter location" value={location} onChange={e => setLocation(e.target.value)} list="locations" className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent" />
                  <datalist id="locations">
                    {locations.map(loc => <option key={loc} value={loc} />)}
                  </datalist>
                </div>

                {/* Search Button */}
                <button onClick={handleSearch} className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  <Search className="mr-2" size={20} />
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="py-20 relative bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="glass-effect p-6 rounded-2xl border border-white/20 sticky top-32">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <Filter className="mr-2" size={20} />
                  Categories
                </h3>
                <div className="space-y-3">
                  {categories.map(category => <button key={category.id} onClick={() => setSelectedCategory(category.id)} className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center justify-between ${selectedCategory === category.id ? 'bg-[#038ee0] text-white shadow-lg' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}>
                      <span>{category.name}</span>
                      <span className="text-sm opacity-75">{category.count}</span>
                    </button>)}
                </div>
              </div>
            </div>

            {/* Jobs List */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-white">
                  Found {filteredJobs.length} Jobs
                </h2>
                <div className="text-gray-400 text-sm">
                  Showing latest opportunities
                </div>
              </div>

              <div className="space-y-6">
                {filteredJobs.map((job, index) => <div key={job.id} className="glass-effect p-8 rounded-2xl border border-white/20 hover-lift animate-slideInUp" style={{
                animationDelay: `${index * 0.1}s`
              }}>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <h3 className="text-2xl font-bold text-white mr-3">{job.title}</h3>
                          {job.featured && <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                              <Star className="mr-1" size={12} />
                              Featured
                            </span>}
                        </div>
                        <p className="text-[#038ee0] font-semibold mb-4">{job.company}</p>
                        <p className="text-gray-300 mb-4">{job.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {job.skills.map((skill, idx) => <span key={idx} className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm border border-white/20">
                              {skill}
                            </span>)}
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end space-y-2">
                        <button className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                          Apply Now
                        </button>
                        <button className="text-gray-400 hover:text-white transition-colors duration-300">
                          Save Job
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
                      <div className="flex items-center">
                        <MapPin className="mr-2" size={16} />
                        {job.location}
                      </div>
                      <div className="flex items-center">
                        <Briefcase className="mr-2" size={16} />
                        {job.type}
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="mr-2" size={16} />
                        {job.salary}
                      </div>
                      <div className="flex items-center">
                        <Clock className="mr-2" size={16} />
                        {job.posted}
                      </div>
                    </div>
                  </div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>;
};
export default Jobs;