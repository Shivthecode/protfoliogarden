import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  // --- Raw SVGs ---
  const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );

  const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  );

  const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
  );

  // --- Background Decorative Plants ---
  const CornerPlants = () => (
    <>
      <motion.svg
        animate={{ rotate: [-2, 2, -2], transformOrigin: 'bottom left' }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-10 -left-10 w-36 sm:w-48 h-auto z-0 drop-shadow-[0_0_15px_rgba(34,197,94,0.15)] pointer-events-none opacity-30 sm:opacity-40"
        viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M150 300 Q120 150 180 0" stroke="#16a34a" strokeWidth="3" strokeLinecap="round"/>
        <path d="M140 220 Q70 200 90 120 Q130 140 145 190" fill="#15803d"/>
        <path d="M145 150 Q50 120 80 40 Q130 70 155 120" fill="#16a34a"/>
        <path d="M165 80 Q100 40 140 -20 Q180 10 175 60" fill="#22c55e"/>
      </motion.svg>

      <motion.svg
        animate={{ rotate: [2, -2, 2], transformOrigin: 'bottom right' }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-10 -right-10 w-36 sm:w-48 h-auto z-0 drop-shadow-[0_0_15px_rgba(34,197,94,0.15)] pointer-events-none opacity-30 sm:opacity-40"
        viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M50 300 Q80 150 20 0" stroke="#16a34a" strokeWidth="3" strokeLinecap="round"/>
        <path d="M60 220 Q130 200 110 120 Q70 140 55 190" fill="#15803d"/>
        <path d="M55 150 Q150 120 120 40 Q70 70 45 120" fill="#16a34a"/>
        <path d="M35 80 Q100 40 60 -20 Q20 10 25 60" fill="#22c55e"/>
      </motion.svg>
    </>
  );

  return (
    <section className="relative w-full min-h-screen bg-[#050806] flex items-center justify-center py-20 px-5 sm:px-10 lg:px-20 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] lg:w-[600px] h-[350px] sm:h-[500px] lg:h-[600px] bg-green-900/10 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none z-0"></div>
      
      {/* Decorative Plants & Fireflies */}
      <CornerPlants />
      <motion.div animate={{ y: [-15, 15, -15], opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/4 right-1/4 w-2 h-2 bg-green-400 rounded-full shadow-[0_0_12px_#4ade80] pointer-events-none" />
      <motion.div animate={{ y: [15, -15, 15], opacity: [0.1, 0.5, 0.1] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 bg-green-200 rounded-full shadow-[0_0_10px_#bbf7d0] pointer-events-none" />

      <div className="max-w-4xl w-full flex flex-col z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12 flex flex-col items-center"
        >
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <span className="text-xs sm:text-sm text-green-500 font-medium tracking-wide flex items-center gap-2">
              <LeafIcon /> Get In Touch
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-3 sm:mb-4 tracking-tight">
            Let's <span className="text-green-500">Connect.</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg font-light max-w-md sm:max-w-lg mx-auto leading-relaxed px-2">
            Have a project in mind? Plant a seed in my inbox and let's grow it into something amazing together.
          </p>
        </motion.div>

        {/* Form Container */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto w-full relative px-2 sm:px-0"
        >
          {/* Subtle glowing border wrapper */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-transparent to-green-500/20 rounded-2xl blur-md opacity-50"></div>
          
          <form className="relative bg-white/[0.02] p-6 sm:p-8 md:p-10 rounded-2xl border border-white/5 backdrop-blur-xl flex flex-col gap-5 sm:gap-6 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs sm:text-sm font-medium text-gray-300 ml-1">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-white placeholder-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                  placeholder="Shivansh"
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs sm:text-sm font-medium text-gray-300 ml-1">Your Email</label>
                <input 
                  type="email" 
                  className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-white placeholder-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300"
                  placeholder="shivnansh@example.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs sm:text-sm font-medium text-gray-300 ml-1">Message</label>
              <textarea 
                rows="4"
                className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 text-sm sm:text-base text-white placeholder-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all duration-300 resize-none"
                placeholder="Hello! I'd like to talk about..."
              ></textarea>
            </div>

            <button 
              type="button"
              className="mt-2 flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-500 text-white font-medium py-3.5 sm:py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(34,197,94,0.2)] hover:shadow-[0_0_30px_rgba(34,197,94,0.4)] hover:-translate-y-1 text-sm sm:text-base"
            >
              Send Message <SendIcon />
            </button>
          </form>

          {/* Direct Email Option */}
          <div className="mt-8 flex items-center justify-center gap-3 text-gray-400 text-xs sm:text-sm font-light">
            <span className="w-6 sm:w-8 h-[1px] bg-white/10"></span>
            Or email me directly at
            <span className="w-6 sm:w-8 h-[1px] bg-white/10"></span>
          </div>
          <div className="mt-4 flex justify-center">
            <a href="mailto:shivansh@example.com" className="flex items-center gap-2 text-gray-300 hover:text-green-400 transition-colors font-medium text-xs sm:text-sm bg-white/[0.02] border border-white/5 px-5 sm:px-6 py-2.5 rounded-full">
              <MailIcon /> shivansh@example.com
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Contact;