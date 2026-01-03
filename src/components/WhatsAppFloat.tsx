
import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppFloat = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const phoneNumber = '+919949880976';
  const defaultMessage = 'Hi! I am interested in learning more about Steffett\'s services. Can you help me?';

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Preview */}
      {isOpen && (
        <div className="mb-4 glass-effect rounded-2xl p-6 w-80 animate-fadeInUp shadow-2xl border border-white/20">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mr-3 neon-glow">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-white">Steffett Support</div>
                <div className="text-sm text-green-400 flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                  Online Now
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-all duration-200"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="bg-white/10 p-4 rounded-xl mb-4 border border-white/20">
            <p className="text-sm text-gray-300 leading-relaxed">
              Hi there! 👋 Welcome to Steffett. Ready to transform your career? 
              Let's chat about your goals!
            </p>
          </div>
          
          <button
            onClick={handleWhatsAppClick}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-4 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center font-semibold shadow-lg hover:shadow-xl neon-glow"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Start Chat on WhatsApp
          </button>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 animate-pulse-slow neon-glow"
      >
        <MessageCircle size={28} />
      </button>
    </div>
  );
};

export default WhatsAppFloat;
