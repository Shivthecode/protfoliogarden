import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
  const [active, setActive] = useState('Home');
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Journey', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#050806]/50 backdrop-blur-lg px-6 md:px-8 py-4 flex items-center justify-between font-sans border-b border-white/10 z-50 transition-all duration-300 shadow-sm shadow-black/20">
      
      {/* Logo Section with Integrated Login Logic */}
      <Link to="/login" title="Master Gardener Login" className="flex items-center gap-3 cursor-pointer relative z-50 group no-underline">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="28" 
          height="28" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="text-[#65a30d] group-hover:scale-110 transition-transform duration-300"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
        </svg>
        <span className="text-white text-xl font-bold tracking-wide">
          Portfolio <span className="text-[#65a30d]">Garden</span>
        </span>
      </Link>

      {/* Desktop Navigation Links */}
      <ul className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <li key={link} className="relative">
            <button
              onClick={() => setActive(link)}
              className={`text-sm font-medium transition-colors duration-300 ${
                active === link ? 'text-[#65a30d]' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link}
            </button>
            
            {active === link && (
              <motion.div
                layoutId="navbar-underline"
                className="absolute left-0 -bottom-2 w-full h-[2px] bg-[#65a30d]"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </li>
        ))}
      </ul>

      {/* Desktop Connect Button */}
      <button className="hidden md:flex items-center gap-2 px-5 py-2 rounded-lg border border-[#65a30d] text-white hover:bg-[#65a30d]/10 transition-colors text-sm font-medium">
        Let's Connect <span className="text-lg">🌿</span>
      </button>

      {/* Mobile Hamburger Button */}
      <button 
        className="md:hidden text-gray-300 hover:text-white transition-colors relative z-50 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        )}
      </button>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-[#050806]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/50 py-8 flex flex-col items-center gap-6 md:hidden z-40"
          >
            <ul className="flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <li key={`mobile-${link}`} className="relative">
                  <button
                    onClick={() => {
                      setActive(link);
                      setIsOpen(false);
                    }}
                    className={`text-lg font-medium transition-colors duration-300 ${
                      active === link ? 'text-[#65a30d]' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link}
                  </button>
                  
                  {active === link && (
                    <motion.div
                      layoutId="mobile-navbar-underline"
                      className="absolute left-0 -bottom-2 w-full h-[2px] bg-[#65a30d]"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </li>
              ))}
            </ul>
            
            <div className="w-24 h-[1px] bg-white/10 my-2"></div>
            
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#65a30d]/10 border border-[#65a30d] text-[#65a30d] hover:bg-[#65a30d] hover:text-[#050806] font-medium transition-all">
              Let's Connect <span className="text-lg">🌿</span>
            </button>

            {/* Mobile Secret Login Link */}
            <Link 
              to="/login" 
              onClick={() => setIsOpen(false)}
              className="text-xs text-gray-500 hover:text-green-500 transition-colors mt-2"
            >
              🌱 Admin Portal Access
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;