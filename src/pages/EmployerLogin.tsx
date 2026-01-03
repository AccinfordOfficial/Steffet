import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import TopBar from '../components/TopBar';
import { Building, Phone, Mail, ArrowRight, Shield } from 'lucide-react';

const EmployerLogin = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showOTP, setShowOTP] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    fullName: '',
    email: '',
    otp: ''
  });
  const [otpError, setOtpError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOTP(true);
    setOtpError('');
  };

  const handleOTPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.otp === '123456') {
      setOtpError('');
      navigate('/admin/dashboard');
    } else {
      setOtpError('Invalid OTP. Please enter 123456.');
    }
  };

  return (
    <div className="min-h-screen">
      <TopBar />
      <Navigation />
      
      <div className="pt-32 pb-20 min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-purple-900/10 to-gray-900/20"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#038ee0]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#038ee0]/5 rounded-full blur-3xl"></div>

        <div className="relative max-w-md w-full mx-4">
          <div className="glass-effect p-8 rounded-3xl border border-white/20 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#038ee0] rounded-2xl flex items-center justify-center mx-auto mb-4 neon-glow">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Employer {isLogin ? 'Login' : 'Register'}
              </h1>
              <p className="text-gray-300">
                {isLogin ? 'Welcome back! Access your employer dashboard.' : 'Join our network of leading employers.'}
              </p>
            </div>

            {!showOTP ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent"
                      placeholder="Enter your company name"
                    />
                  </div>
                )}

                {!isLogin && (
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent"
                      placeholder="Enter business email"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary py-3 px-6 rounded-xl font-semibold flex items-center justify-center neon-glow"
                >
                  {isLogin ? 'Send OTP' : 'Verify OTP'}
                  <ArrowRight className="ml-2" size={20} />
                </button>
              </form>
            ) : (
              <form onSubmit={handleOTPSubmit} className="space-y-6">
                <div className="text-center mb-6">
                  <Shield className="w-12 h-12 text-[#038ee0] mx-auto mb-3" />
                  <h3 className="text-xl font-semibold text-white mb-2">Verify OTP</h3>
                  <p className="text-gray-300 text-sm">
                    We've sent a verification code to {formData.phone}
                  </p>
                </div>

                <div>
                  <label htmlFor="otp" className="block text-sm font-medium text-gray-300 mb-2">
                    Enter OTP *
                  </label>
                  <input
                    type="text"
                    id="otp"
                    name="otp"
                    value={formData.otp}
                    onChange={handleInputChange}
                    required
                    maxLength={6}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-center text-2xl tracking-widest placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#038ee0] focus:border-transparent"
                    placeholder="123456"
                  />
                  {otpError && (
                    <div className="text-red-400 text-sm mt-2">{otpError}</div>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary py-3 px-6 rounded-xl font-semibold flex items-center justify-center neon-glow"
                >
                  Verify & Continue
                  <ArrowRight className="ml-2" size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowOTP(false);
                    setFormData({ ...formData, otp: '' });
                    setOtpError('');
                  }}
                  className="w-full text-[#038ee0] hover:text-white transition-colors duration-300 text-sm"
                >
                  Back to {isLogin ? 'Login' : 'Register'}
                </button>
              </form>
            )}

            {/* Toggle Login/Register */}
            <div className="mt-8 text-center">
              <p className="text-gray-300">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <button
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setShowOTP(false);
                    setFormData({ phone: '', fullName: '', email: '', otp: '' });
                    setOtpError('');
                  }}
                  className="ml-2 text-[#038ee0] hover:text-white transition-colors duration-300 font-semibold"
                >
                  {isLogin ? 'Register' : 'Login'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerLogin;