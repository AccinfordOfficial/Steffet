
import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import { MapPin, Phone, Mail, Send, Clock, MessageSquare, Globe } from 'lucide-react';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Footer from '../components/Footer';
import TopBar from '@/components/TopBar';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Headquarters',
      details: ['Plot-19 Chandrapur Colony', 'LB Nagar, Hyderabad - 74', 'Telangana, India'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Phone,
      title: 'Phone & WhatsApp',
      details: ['+91 99498 80976', '24/7 Support Available', 'Instant Response'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Mail,
      title: 'Email Support',
      details: ['info@steffett.com', 'careers@steffett.com', 'support@steffett.com'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Globe,
      title: 'Online Presence',
      details: ['www.steffett.com', 'LinkedIn: /steffett', 'Follow us on social media'],
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-orange-900/10"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fadeInUp">
            <div className="inline-flex items-center px-6 py-3 glass-effect rounded-full text-sm font-medium text-blue-400 mb-8 border border-blue-500/20">
              <MessageSquare className="mr-2" size={16} />
              Get In Touch
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-8">
              Let's Start Your <span className="steffett-gradient-text text-glow">Success Story</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Ready to transform your career or business? Connect with our experts and discover 
              how we can help you achieve extraordinary results.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <div
                  key={index}
                  className="glass-effect p-8 rounded-2xl border border-white/20 hover-lift animate-zoomIn text-center"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${info.color} rounded-2xl flex items-center justify-center mx-auto mb-6 neon-glow`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {info.title}
                  </h3>
                  <div className="space-y-2">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-300 text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 relative">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div className="glass-effect p-8 rounded-3xl border border-white/20 animate-slideInLeft">
                <h2 className="text-3xl font-bold text-white mb-8">Contact Information</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="w-14 h-14 steffett-gradient rounded-xl flex items-center justify-center mr-4 flex-shrink-0 neon-glow">
                      <MapPin className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-2 text-lg">Our Location</h4>
                      <p className="text-gray-300 leading-relaxed">
                        Plot-19 Chandrapur Colony,<br />
                        LB Nagar, Hyderabad - 74<br />
                        Telangana, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 neon-glow">
                      <Phone className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-2 text-lg">Call Us</h4>
                      <p className="text-gray-300 mb-1">+91 91774 75149</p>
                      <p className="text-sm text-gray-400">Available 24/7</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-14 h-14 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 neon-glow">
                      <Mail className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-2 text-lg">Email Us</h4>
                      <p className="text-gray-300 mb-1">info@steffett.com</p>
                      <p className="text-sm text-gray-400">Quick Response</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 neon-glow">
                      <Clock className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-2 text-lg">Business Hours</h4>
                      <p className="text-gray-300 mb-1">Mon - Fri: 9:00 AM - 6:00 PM</p>
                      <p className="text-gray-300">Sat: 9:00 AM - 2:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="steffett-gradient p-8 rounded-3xl text-white shadow-2xl neon-glow animate-slideInLeft">
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-6">Why Choose Steffett?</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                      16+ Years of Excellence
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                      2500+ Success Stories
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                      800+ Partner Companies
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                      24/7 Support Available
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="glass-effect p-8 rounded-3xl border border-white/20 shadow-2xl animate-slideInRight">
                <h2 className="text-3xl font-bold text-white mb-8">Send us a Message</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your company name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="" className="bg-gray-800">Select a subject</option>
                      <option value="job-search" className="bg-gray-800">Job Search Assistance</option>
                      <option value="hiring" className="bg-gray-800">Hiring Requirements</option>
                      <option value="partnership" className="bg-gray-800">Partnership Opportunities</option>
                      <option value="support" className="bg-gray-800">Technical Support</option>
                      <option value="other" className="bg-gray-800">Other Inquiries</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      placeholder="Tell us about your requirements or questions..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full steffett-gradient text-white py-4 px-6 rounded-xl font-semibold hover:shadow-2xl transition-all duration-500 flex items-center justify-center neon-glow transform hover:-translate-y-1"
                  >
                    <Send className="mr-2" size={20} />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-effect p-8 rounded-3xl border border-white/20 shadow-2xl animate-fadeInUp">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">
                Visit Our <span className="steffett-gradient-text text-glow">Office</span>
              </h2>
              <p className="text-gray-300">
                Located in the heart of Hyderabad's tech hub
              </p>
            </div>
            <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center border border-white/20">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-300 text-lg font-semibold">Interactive Map</p>
                <p className="text-gray-400">Plot-19 Chandrapur Colony, LB Nagar, Hyderabad - 74</p>
                <button className="mt-4 steffett-gradient text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300">
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
      <WhatsAppFloat />
    </div>
  );
};

export default Contact;
