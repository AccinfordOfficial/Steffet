
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Job Seekers', href: '#jobs' },
    { name: 'Employers', href: '#employers' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
   <header
  className={`sticky top-0 z-50 transition-all duration-300 border-b ${
    isScrolled
      ? 'bg-white/95 backdrop-blur-md shadow-lg border-gray-400'
      : 'bg-blue-50/80 backdrop-blur-md border-gray-200'
  }`}
  style={{ height: '10px', borderBottomWidth: '2px' }}
>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/lovable-uploads/af277420-4b7f-4ca6-b0f2-1a3175828b8d.png" 
              alt="Steffett Logo" 
              className="h-50 w-100"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <a
              href="#jobs"
              className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-2 rounded-full hover:from-blue-700 hover:to-orange-600 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Find Your Job
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#jobs"
                className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-2 rounded-full text-center font-medium shadow-lg mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Find Your Job
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
