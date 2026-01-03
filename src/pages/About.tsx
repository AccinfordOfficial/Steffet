
import React from 'react';
import Navigation from '../components/Navigation';
import { Award, Target, Eye, Users, TrendingUp, Globe } from 'lucide-react';
import WhatsAppFloat from '../components/WhatsAppFloat';
import Footer from '../components/Footer';
import TopBar from '@/components/TopBar';

const About = () => {
  const stats = [
    { number: '16+', label: 'Years of Excellence', icon: Award },
    { number: '2500+', label: 'Success Stories', icon: TrendingUp },
    { number: '800+', label: 'Global Partners', icon: Globe },
    { number: '100+', label: 'Expert Team', icon: Users }
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To revolutionize career transformation through cutting-edge technology, personalized guidance, and unwavering commitment to excellence.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'Becoming the global leader in career consulting, where every professional finds their perfect path to success.'
    },
    {
      icon: Award,
      title: 'Our Values',
      description: 'Innovation, integrity, excellence, and dedication to creating meaningful connections that drive sustainable success.'
    }
  ];

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-orange-900/10"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fadeInUp">
            <div className="inline-flex items-center px-6 py-3 glass-effect rounded-full text-sm font-medium text-blue-400 mb-8 border border-blue-500/20">
              🏢 About Steffett
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-8">
              Sculpting <span className="steffett-gradient-text text-glow">Excellence</span> Since 2008
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              From a visionary startup in Hyderabad to a global leader in career transformation, 
              our journey has been defined by innovation, excellence, and unwavering commitment to success.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div 
                  key={index} 
                  className="text-center glass-effect p-8 rounded-2xl hover-lift animate-zoomIn border border-white/10"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <IconComponent className="w-12 h-12 steffett-gradient-text mx-auto mb-4" />
                  <div className="text-4xl md:text-5xl font-bold steffett-gradient-text text-glow mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 relative">
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Content */}
            <div className="animate-slideInLeft">
              <h2 className="text-4xl font-bold text-white mb-8">
                Leading the Future of <span className="steffett-gradient-text text-glow">Career Innovation</span>
              </h2>
              <div className="space-y-8 text-gray-300 leading-relaxed text-lg">
                <p>
                  Born from a revolutionary vision in 2008, Steffett emerged in Hyderabad's tech landscape 
                  with a mission to transform how careers are built and dreams are realized. What started 
                  as a passionate endeavor has evolved into a global phenomenon.
                </p>
                <p>
                  Today, we stand at the forefront of career consulting innovation, having successfully 
                  guided over 2,500 professionals through their career transformation journeys. Our 
                  partnerships with 800+ companies across industries create an ecosystem of endless possibilities.
                </p>
                <p>
                  Our secret? We don't just find jobs – we architect careers. Through cutting-edge AI, 
                  personalized mentorship, and deep industry insights, we create perfect synergies between 
                  talent and opportunity.
                </p>
              </div>
            </div>

            {/* Right Content - Founder */}
            <div className="animate-slideInRight">
              <div className="relative">
                <div className="glass-effect p-8 rounded-3xl shadow-2xl border border-white/20 hover-lift">
                  <div className="text-center">
                    <div className="w-32 h-32 steffett-gradient rounded-full flex items-center justify-center mx-auto mb-6 neon-glow">
                      <Users className="w-16 h-16 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Sekhar Anthati
                    </h3>
                    <p className="text-blue-400 mb-6 font-semibold">CEO & Visionary Founder</p>
                    <p className="text-gray-300 italic leading-relaxed">
                      "Every career is a masterpiece waiting to be sculpted. Our role is to provide 
                      the tools, guidance, and vision to help professionals create their ultimate success story."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 relative">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-white mb-6">
              Our Core <span className="steffett-gradient-text text-glow">Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that drive our passion and define our commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div 
                  key={index}
                  className="glass-effect p-8 rounded-3xl shadow-2xl border border-white/10 hover-lift animate-zoomIn"
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  <div className="w-20 h-20 steffett-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 neon-glow">
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 text-center">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-center">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
        <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default About;
