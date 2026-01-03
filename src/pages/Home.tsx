
import React, { useState, useEffect, useRef } from 'react';
import Navigation from '../components/Navigation';
import TopBar from '../components/TopBar';
import { ArrowRight, Play, Sparkles, Target, Zap, Users, Building, Award, TrendingUp, CheckCircle, Star, Briefcase, Search, MapPin, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Footer from '../components/Footer';
import Typed from 'typed.js';

const Home = () => {
  const navigate = useNavigate();
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');
  const [jobCategory, setJobCategory] = useState('');

  const jobCategories = [
    'Technology',
    'Marketing',
    'Sales',
    'Finance',
    'Healthcare',
    'Education',
    'Engineering',
    'Design',
    'Management',
    'Operations'
  ];

  const locations = [
    'Hyderabad',
    'Bangalore',
    'Mumbai',
    'Pune',
    'Chennai',
    'Delhi',
    'Noida',
    'Gurgaon'
  ];
  
  const typedRef = useRef<HTMLSpanElement>(null);

useEffect(() => {
  const typed = new Typed(typedRef.current, {
    strings: [
      "Explore 5L+ jobs. Steffett helps you transform your career with smart consulting",
      "Find your dream job today — your journey starts with Steffett",
      "Unlock your potential with Steffett's expert career guidance",
      "Steffett: Your partner in career success",
      "Discover opportunities that match your skills and aspirations",
      "Join thousands of successful candidates with Steffett's help"
    ],
    typeSpeed: 40,
    backSpeed: 20,
    backDelay: 2000,
    loop: true,
    showCursor: true,
    cursorChar: '|',
  });
  return () => typed.destroy();
}, []);
  const handleJobSearch = () => {
    // Navigate to jobs page with search parameters
    const searchParams = new URLSearchParams();
    if (jobTitle) searchParams.set('title', jobTitle);
    if (location) searchParams.set('location', location);
    if (jobCategory) searchParams.set('category', jobCategory);
    
    navigate(`/jobs?${searchParams.toString()}`);
  };

  const services = [
    {
      icon: Users,
      title: 'Talent Acquisition',
      description: 'Find the perfect candidates with our AI-powered matching system.'
    },
    {
      icon: Building,
      title: 'Corporate Solutions',
      description: 'Comprehensive HR and payroll management for enterprises.'
    },
    {
      icon: Briefcase,
      title: 'Contract Staffing',
      description: 'Flexible staffing solutions for project-based requirements.'
    }
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: '16+ Years Experience',
      description: 'Proven track record in job consulting and placement services.'
    },
    {
      icon: TrendingUp,
      title: '98% Success Rate',
      description: 'Industry-leading placement success rate with guaranteed results.'
    },
    {
      icon: Users,
      title: '50,000+ Candidates',
      description: 'Extensive network of pre-verified professionals across industries.'
    },
    {
      icon: Building,
      title: '800+ Companies',
      description: 'Trusted by leading companies for their hiring needs.'
    }
  ];

  const recentlyHired = [
    { company: 'TechCorp Solutions', logo: '🏢', positions: 45 },
    { company: 'Digital Dynamics', logo: '💻', positions: 32 },
    { company: 'Innovation Labs', logo: '🔬', positions: 28 },
    { company: 'Global Systems', logo: '🌐', positions: 38 }
  ];

  const trendingJobs = [
    { title: 'Senior Full Stack Developer', company: 'TechCorp', salary: '₹15-20 LPA', location: 'Hyderabad' },
    { title: 'Data Scientist', company: 'Analytics Pro', salary: '₹18-25 LPA', location: 'Bangalore' },
    { title: 'UI/UX Designer', company: 'Design Studios', salary: '₹12-18 LPA', location: 'Mumbai' },
    { title: 'DevOps Engineer', company: 'Cloud Solutions', salary: '₹16-22 LPA', location: 'Pune' }
  ];

  return (
    
    <div className="min-h-screen relative overflow-hidden">
      <TopBar />
      <Navigation />
      
      {/* Hero Section - Completely Redesigned */}
     <section
        className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden"
        style={{
          backgroundImage: "url('/lovable-uploads/chairsup.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
       
 <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 glass-effect rounded-full text-sm font-medium text-[#038ee0] mb-8 animated-border">
              <Sparkles className="mr-2" size={16} />
              Welcome to Your Career Transformation Journey
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8">
              <span className="text-white">Find Your</span>
              <span className="text-[#038ee0]"> Dream Job</span>
              <span className="text-white"> Now</span>
            </h1>

            <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
              <span ref={typedRef}></span>
            </p>

            {/* Enhanced Job Search Section */}
            <div className="max-w-6xl mx-auto mb-16">
              <div className="glass-effect p-8 rounded-3xl border border-white/10 shadow-2xl">
                <div className="grid md:grid-cols-4 gap-4">
                  {/* Job Title Input */}
                  <div className="md:col-span-1 relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <Search size={20} />
                    </div>
                    <input
                      type="text"
                      placeholder="Job title, skills, company"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent"
                    />
                  </div>

                  {/* Location Dropdown */}
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <MapPin size={20} />
                    </div>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-12 pr-10 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent appearance-none cursor-pointer"
                    >
                      <option value="" className="text-gray-800">Select location</option>
                      {locations.map(loc => (
                        <option key={loc} value={loc} className="text-gray-800">{loc}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                  </div>

                  {/* Job Category Dropdown */}
                  <div className="relative">
                    <select
                      value={jobCategory}
                      onChange={(e) => setJobCategory(e.target.value)}
                      className="w-full px-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent appearance-none cursor-pointer"
                    >
                      <option value="" className="text-gray-800">Select category</option>
                      {jobCategories.map(category => (
                        <option key={category} value={category} className="text-gray-800">{category}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                  </div>

                  {/* Search Button */}
                  <button
                    onClick={handleJobSearch}
                    className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Search className="mr-2" size={20} />
                    Search Jobs
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-5xl font-bold text-[#038ee0] mb-2">500K+</div>
                <div className="text-lg text-gray-300">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-[#038ee0] mb-2">800+</div>
                <div className="text-lg text-gray-300">Top Companies</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-[#038ee0] mb-2">16+</div>
                <div className="text-lg text-gray-300">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 relative bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              About <span className="text-[#038ee0]">Steffett</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              For over 16 years, Steffett has been at the forefront of career transformation, 
              helping professionals achieve their dreams and companies find exceptional talent.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Our Journey</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                Founded in 2008, Steffett has evolved from a traditional recruitment agency 
                to a technology-driven career solutions platform. We've successfully placed 
                over 2,500 professionals across diverse industries, building lasting relationships 
                with both candidates and employers.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our commitment to excellence and innovation has made us the preferred choice 
                for career advancement and talent acquisition in the region.
              </p>
            </div>
            <div>
              <div className="glass-effect p-8 rounded-3xl border border-white/20">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-[#038ee0] mb-2">2500+</div>
                    <div className="text-gray-300">Professionals Placed</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#038ee0] mb-2">800+</div>
                    <div className="text-gray-300">Partner Companies</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#038ee0] mb-2">98%</div>
                    <div className="text-gray-300">Success Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#038ee0] mb-2">16+</div>
                    <div className="text-gray-300">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Why Choose <span className="text-[#038ee0]">Steffett</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience the difference with our innovative approach to career consulting and talent acquisition.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="glass-effect p-8 rounded-2xl border border-white/20 text-center"
                >
                  <div className="w-16 h-16 bg-[#038ee0] rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Our <span className="text-[#038ee0]">Services</span>
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center text-[#038ee0] hover:text-white transition-colors duration-300"
            >
              View All Services
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="glass-effect p-8 rounded-2xl border border-white/20"
                >
                  <div className="w-16 h-16 bg-[#038ee0] rounded-2xl flex items-center justify-center mb-6">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trending Jobs Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Trending <span className="text-[#038ee0]">Job Opportunities</span>
            </h2>
            <Link
              to="/jobs"
              className="inline-flex items-center text-[#038ee0] hover:text-white transition-colors duration-300"
            >
              View All Jobs
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingJobs.map((job, index) => (
              <div
                key={index}
                className="glass-effect p-6 rounded-2xl border border-white/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <Star className="w-5 h-5 text-[#038ee0]" />
                  <span className="text-xs text-gray-400">TRENDING</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{job.title}</h3>
                <p className="text-gray-300 text-sm mb-2">{job.company}</p>
                <p className="text-[#038ee0] font-semibold mb-2">{job.salary}</p>
                <p className="text-gray-400 text-xs">{job.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Hired Companies */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Recently Hired <span className="text-[#038ee0]">Companies</span>
            </h2>
            <p className="text-xl text-gray-300">
              Trusted by leading companies for their talent acquisition needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recentlyHired.map((company, index) => (
              <div
                key={index}
                className="glass-effect p-6 rounded-2xl border border-white/20 text-center"
              >
                <div className="text-4xl mb-4">{company.logo}</div>
                <h3 className="text-lg font-bold text-white mb-2">{company.company}</h3>
                <p className="text-[#038ee0] font-semibold">{company.positions} Positions Filled</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-[#038ee0]/10 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div>
            <h2 className="text-5xl font-bold text-white mb-6">
              Ready to Transform Your <span className="text-[#038ee0]">Career</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join thousands of professionals who have already transformed their careers with Steffett. 
              Your dream job is just one click away.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/employee-login"
                className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-8 py-4 rounded-xl font-semibold shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 flex items-center justify-center"
              >
                <Users className="mr-3" size={20} />
                Join as Job Seeker
                <ArrowRight className="ml-3" size={20} />
              </Link>
              <Link
                to="/employer-login"
                className="glass-effect text-white px-8 py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl border border-white/20 hover:border-white/40 transition-all duration-500 flex items-center justify-center"
              >
                <Building className="mr-3" size={20} />
                Hire Top Talent
                <ArrowRight className="ml-3" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Home;