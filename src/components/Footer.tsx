
import React from 'react';
import { MapPin, Phone, Mail, Globe, Linkedin, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const services = [
    'Outsourcing Solutions',
    'Payroll Management', 
    'Job Requirements Fulfillment',
    'Talent Acquisition',
    'Contract Staffing',
    'HR Consulting & Support'
  ];

  const quickLinks = [
    'About Us',
    'Services',
    'Job Seekers',
    'Employers',
    'Contact',
    'Privacy Policy'
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              {/* Larger White Logo for Footer */}
             <Link to="/"><img 
                src="/lovable-uploads/af277420-4b7f-4ca6-b0f2-1a3175828b8d.png" 
                alt="Steffett Logo" 
                className="h-16 w-auto mb-4 filter brightness-0 invert"
              /></Link>
              <p className="text-gray-400 leading-relaxed">
                Sculpting careers into success stories. Your trusted partner in job consulting and talent solutions since 2008.
              </p>
            </div>
            
            <div className="flex space-x-4">

              <a href="https://www.linkedin.com/in/steffett-jobportal-80210a372/" target="_blank" className="bg-[#038ee0] p-2 rounded-lg hover:bg-[#026aa3] transition-colors duration-200">
                <Facebook size={18} />
              </a>

              <a href="https://www.linkedin.com/in/steffett-jobportal-80210a372/"  target="_blank" className="bg-[#038ee0] p-2 rounded-lg hover:bg-[#026aa3] transition-colors duration-200">
                <Youtube size={18} />
              </a>


              <a href="https://www.linkedin.com/in/steffett-jobportal-80210a372/" target="_blank" className="bg-[#038ee0] p-2 rounded-lg hover:bg-[#026aa3] transition-colors duration-200">
                <Linkedin size={18} />
              </a>
              <a href="https://x.com/Steffett20" target="_blank" className="bg-[#038ee0] p-2 rounded-lg hover:bg-[#026aa3] transition-colors duration-200">
                <Twitter size={18} />
              </a>
              <a href="https://www.instagram.com/steffett_20/" target="_blank" className="bg-[#038ee0] p-2 rounded-lg hover:bg-[#026aa3] transition-colors duration-200">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link to="#services" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={`#${link.toLowerCase().replace(/\s+/g, '')}`} className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-[#038ee0] mr-3 mt-0.5 flex-shrink-0" />
                <div className="text-gray-400 text-sm">
                  Plot No: 19 Chandrapur colony, LB Nagar, Hyderabad -74
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-[#038ee0] mr-3 flex-shrink-0" />
                <a href="tel:+919949880976" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                  +91 91774 75149
                </a>
              </div>
              
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-[#038ee0] mr-3 flex-shrink-0" />
                <a href="mailto:info@steffett.com" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                  info@steffett.com
                </a>
              </div>
              
              <div className="flex items-center">
                <Globe className="w-5 h-5 text-[#038ee0] mr-3 flex-shrink-0" />
                <a href="https://steffett.com" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                  www.steffett.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Steffett. All rights reserved. | Developed by <a href="https://accinford.com" target='_blank' className='text-white'>Accinford Technologies Pvt Ltd., LB Nagar, Hyderabad </a> for success
            </div>
            <div className="flex space-x-6 text-sm">
              <Link to="/Privacypolicy" className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/Termsofservice" className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </Link>
              
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
