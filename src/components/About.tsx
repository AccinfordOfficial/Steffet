
import React from 'react';
import { Award, Target, Eye, Users } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '1000+', label: 'Successful Placements' },
    { number: '500+', label: 'Partner Companies' },
    { number: '50+', label: 'Industry Experts' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To bridge the gap between exceptional talent and outstanding opportunities through innovative consulting solutions.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'Becoming the most trusted partner in career transformation and business growth across industries.'
    },
    {
      icon: Award,
      title: 'Our Values',
      description: 'Excellence, integrity, innovation, and commitment to creating lasting relationships and sustainable success.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fadeInUp">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-orange-100 rounded-full text-sm font-medium text-blue-800 mb-6">
            🏢 About Steffett
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sculpting <span className="steffett-gradient-text">Success</span> Since 2008
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            With over 15 years of excellence in job consulting, we've transformed careers and businesses 
            through our innovative approach to talent solutions.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl md:text-5xl font-bold steffett-gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <div className="animate-slideInLeft">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Leading the Future of <span className="steffett-gradient-text">Job Consulting</span>
            </h3>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                Founded in 2008 in the vibrant city of Hyderabad, Steffett has evolved from a small 
                consulting firm into a powerhouse of talent solutions. Our journey began with a simple 
                vision: to revolutionize how businesses find talent and how professionals discover opportunities.
              </p>
              <p>
                Today, we stand as industry leaders, having successfully placed over 1000 professionals 
                across various sectors while partnering with 500+ companies worldwide. Our expertise spans 
                across technology, healthcare, finance, manufacturing, and emerging industries.
              </p>
              <p>
                What sets us apart is our commitment to understanding the unique needs of both employers 
                and job seekers, creating perfect matches that drive long-term success and satisfaction.
              </p>
            </div>
          </div>

          {/* Right Content - Image/Visual */}
          <div className="animate-slideInRight">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-orange-500 p-8 rounded-2xl shadow-2xl">
                <div className="bg-white p-6 rounded-xl">
                  <div className="text-center">
                    <Users className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      Sekhar Bakthula
                    </h4>
                    <p className="text-gray-600 mb-4">CEO & Founder</p>
                    <p className="text-sm text-gray-600">
                      "Building bridges between talent and opportunity to create lasting success stories."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div 
                key={index}
                className="text-center p-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl hover:shadow-lg transition-all duration-300 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-orange-500 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
