
import React from 'react';
import Navigation from '../components/Navigation';
import { Users, DollarSign, Briefcase, UserCheck, FileText, Headphones, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Footer from '../components/Footer';
import TopBar from '@/components/TopBar';

const Services = () => {
  const services = [
    {
      icon: Users,
      title: 'AI-Powered Outsourcing',
      description: 'Revolutionary outsourcing solutions powered by artificial intelligence to optimize your business operations and accelerate growth.',
      features: ['Smart Resource Allocation', '24/7 Automated Monitoring', 'Predictive Analytics'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: DollarSign,
      title: 'Intelligent Payroll',
      description: 'Next-generation payroll management with blockchain security and real-time processing for businesses of all scales.',
      features: ['Blockchain Security', 'Real-time Processing', 'Tax Optimization'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Briefcase,
      title: 'Quantum Job Matching',
      description: 'Advanced quantum algorithms that create perfect job-candidate matches with unprecedented accuracy and speed.',
      features: ['99.2% Match Accuracy', 'Instant Notifications', 'Cultural Fit Analysis'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: UserCheck,
      title: 'Elite Talent Acquisition',
      description: 'Premium talent acquisition services using advanced AI screening and global network connections.',
      features: ['Global Talent Pool', 'AI Screening', 'Executive Search'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: FileText,
      title: 'Flexible Contract Solutions',
      description: 'Dynamic contract staffing with smart contracts and automated compliance management.',
      features: ['Smart Contracts', 'Automated Compliance', 'Flexible Terms'],
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Headphones,
      title: '24/7 AI HR Support',
      description: 'Round-the-clock HR consulting powered by AI assistants and human expertise for comprehensive support.',
      features: ['AI-Powered Support', '24/7 Availability', 'Expert Consultation'],
      color: 'from-teal-500 to-blue-500'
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
              <Zap className="mr-2" size={16} />
              Next-Generation Solutions
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-8">
              Revolutionary <span className="steffett-gradient-text text-glow">Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Experience the future of HR and recruitment with our AI-powered, cutting-edge solutions 
              designed to transform your business and accelerate career growth.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="group glass-effect p-8 rounded-3xl shadow-2xl border border-white/10 hover-lift animate-zoomIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 neon-glow`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-glow transition-all duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-400">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <button className="w-full steffett-gradient text-white py-3 px-6 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center group-hover:scale-105">
                    Learn More 
                    <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-orange-500/10"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-effect p-12 rounded-3xl shadow-2xl border border-white/20 animate-fadeInUp">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your <span className="steffett-gradient-text text-glow">Business</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of successful companies and professionals who have revolutionized 
              their growth with our cutting-edge solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="steffett-gradient text-white px-8 py-4 rounded-xl font-semibold shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-500 neon-glow"
              >
                Get Free Consultation
              </Link>
              <Link
                to="/jobs"
                className="glass-effect text-white px-8 py-4 rounded-xl font-semibold border border-white/20 hover:border-white/40 transition-all duration-300"
              >
                Explore Opportunities
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
      <WhatsAppFloat />
    </div>
  );
};

export default Services;
