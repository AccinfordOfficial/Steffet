
import React, { useState, useEffect } from 'react';
import { Menu, X, Home, Info, Briefcase, Users, Building, Phone, User, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideTopBar, setHideTopBar] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let lastScrollY = window.scrollY;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Set scrolled state for navigation styling
      setIsScrolled(currentScrollY > 50);
      
      // Hide topbar when scrolling down
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHideTopBar(true);
      } else {
        setHideTopBar(false);
      }
      
      lastScrollY = currentScrollY;
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Services', href: '/services', icon: Briefcase },
    { name: 'Jobs', href: '/jobs', icon: Users },
    { name: 'Employers', href: '/employers', icon: Building },
    { name: 'Contact', href: '/contact', icon: Phone },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Dynamic spacing div to prevent content jumping */}
      <div className={`transition-all duration-500 ${hideTopBar ? 'h-0' : 'h-10'}`}></div>
      
      <header className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
        hideTopBar ? 'top-0' : 'top-10'
      } ${
        isScrolled ? 'glass-effect shadow-2xl' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 group">
              <img 
                src="/lovable-uploads/af277420-4b7f-4ca6-b0f2-1a3175828b8d.png" 
                alt="Steffett Logo" 
                className="h-16 w-auto transition-transform duration-300 group-hover:scale-110"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {navigation.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`relative px-4 py-2 rounded-xl transition-all duration-300 flex items-center space-x-2 group ${
                      isActive(item.href)
                        ? 'bg-[#038ee0] text-white shadow-lg'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <IconComponent size={16} />
                    <span className="font-medium">{item.name}</span>
                    {isActive(item.href) && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full animate-pulse"></div>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Login Dropdown & CTA */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Login Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsLoginOpen(!isLoginOpen)}
                  className="flex items-center space-x-2 text-gray-300 hover:text-white px-4 py-2 rounded-xl hover:bg-white/10 transition-all duration-300"
                >
                  <User size={16} />
                  <span>Login</span>
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isLoginOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isLoginOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 glass-effect rounded-xl shadow-2xl border border-white/20 animate-fadeInUp">
                    <div className="py-2">
                      <Link
                        to="/employee-login"
                        className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                        onClick={() => setIsLoginOpen(false)}
                      >
                        Employee Login
                      </Link>
                      <Link
                        to="/employer-login"
                        className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                        onClick={() => setIsLoginOpen(false)}
                      >
                        Employer Login
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <Link
                to="/jobs"
                className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Find Your Job
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all duration-300"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 glass-effect rounded-2xl mt-2 animate-fadeInUp">
              <nav className="flex flex-col space-y-2 px-4">
                {navigation.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        isActive(item.href)
                          ? 'bg-[#038ee0] text-white'
                          : 'text-gray-300 hover:text-white hover:bg-white/10'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <IconComponent size={18} />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  );
                })}
                
                {/* Mobile Login Options */}
                <div className="border-t border-white/20 pt-4 mt-4">
                  <Link
                    to="/employee-login"
                    className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User size={18} />
                    <span className="font-medium">Employee Login</span>
                  </Link>
                  <Link
                    to="/employer-login"
                    className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Building size={18} />
                    <span className="font-medium">Employer Login</span>
                  </Link>
                </div>
                
                <Link
                  to="/jobs"
                  className="bg-[#038ee0] hover:bg-[#026aa3] text-white px-4 py-3 rounded-xl text-center font-semibold mt-4 transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Find Your Job
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Navigation;
