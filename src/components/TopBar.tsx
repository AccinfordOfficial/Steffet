import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const TopBar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }) + ' - ' + date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="sticky top-0 left-0 right-0 z-40 steffett-primary text-white py-2 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Left - Contact Info */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <Phone size={14} className="mr-1 text-white" />
              <span>+91 91774 75149</span>
            </div>
            <div className="flex items-center">
              <Mail size={14} className="mr-1 text-white" />
              <span>info@steffett.com</span>
            </div>
            <div className="hidden sm:flex items-center">
              <MapPin size={14} className="mr-1 text-white" />
              <span>LB Nagar, Hyderabad, India</span>
            </div>
          </div>

          {/* Center - Date and Time */}
          <div className="hidden lg:block text-center">
            <span className="font-medium text-white">
              {formatDateTime(currentTime)}
            </span>
          </div>

          {/* Right - Social Media */}
          <div className="flex items-center space-x-3">
            <a href="#" className="text-white hover:text-white-400 transition-colors">
              <Linkedin size={16} />
            </a>
            <a href="https://www.linkedin.com/in/steffett-jobportal-80210a372/" target="_blank" className="text-white hover:text-white-400 transition-colors">
              <Facebook size={16} />
            </a>
            <a href="https://x.com/Steffett20" target="_blank" className="text-white hover:text-white-400 transition-colors">
              <Twitter size={16} />
            </a>
            <a href="https://www.instagram.com/steffett_20/" target="_blank" className="text-white hover:text-white-400 transition-colors">
              <Instagram size={16} />
            </a>
            <a href="https://www.youtube.com/@steffett" target="_blank" className="text-white hover:text-white-400 transition-colors">
              <Youtube size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;