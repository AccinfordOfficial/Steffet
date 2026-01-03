
import React from 'react';
import { Users, DollarSign, Briefcase, UserCheck, FileText, Headphones } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Users,
      title: 'Outsourcing Solutions',
      description: 'Comprehensive outsourcing services to streamline your business operations and reduce costs.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: DollarSign,
      title: 'Payroll Management',
      description: 'Efficient payroll processing and management services for businesses of all sizes.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Briefcase,
      title: 'Job Requirements Fulfillment',
      description: 'Matching the right talent with the right opportunities for optimal business success.',
      color: 'from-blue-600 to-purple-600'
    },
    {
      icon: UserCheck,
      title: 'Talent Acquisition',
      description: 'Strategic talent acquisition services to help you find and hire top-tier professionals.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: FileText,
      title: 'Contract Staffing',
      description: 'Flexible contract staffing solutions to meet your project-specific requirements.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Headphones,
      title: 'HR Consulting & Support',
      description: 'Expert HR consulting and support services to optimize your human resource strategies.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-orange-100 rounded-full text-sm font-medium text-blue-800 mb-6">
            🎯 Our Core Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive <span className="steffett-gradient-text">Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer a complete suite of HR and recruitment services designed to elevate your business and career prospects.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fadeInUp border border-gray-100 hover:border-blue-200"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 flex items-center group-hover:translate-x-2 transform transition-transform duration-300">
                  Learn More 
                  <span className="ml-2">→</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-fadeInUp">
          <div className="bg-gradient-to-r from-blue-600 to-orange-500 p-8 rounded-2xl text-white shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Let's discuss how our services can help you achieve your goals and drive success.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg">
              Get Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
