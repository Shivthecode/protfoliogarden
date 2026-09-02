import React from 'react';
import { motion } from 'framer-motion';

const Journey = () => {
  // --- Raw SVGs ---
  const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );

  const SeedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22c4 0 8-4 8-9a10 10 0 0 0-8-11 10 10 0 0 0-8 11c0 5 4 9 8 9z"/>
      <path d="M12 22V12"/>
    </svg>
  );

  const SproutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 20h10"/>
      <path d="M10 20c5.5-2.5.8-6.4 3-10"/>
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/>
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>
    </svg>
  );

  const TreeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-8"/>
      <path d="M12 14c-2.5-3-3-6-3-6s2.5-2 5-2c1.5 0 3 1 3 1s-1.5 3-3 5-2 2-2 2z"/>
      <path d="M12 14c2.5 2 4 4 4 4s-1.5 2-4 2-3-1-3-1 1.5-3 3-5z"/>
    </svg>
  );

  // --- Background Decorative Plants ---
  const CornerPlants = () => (
    <>
      <motion.svg
        animate={{ rotate: [-2, 2, -2], transformOrigin: 'bottom left' }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-10 -left-10 w-48 h-auto z-0 drop-shadow-[0_0_15px_rgba(34,197,94,0.15)] pointer-events-none opacity-40"
        viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M150 300 Q120 150 180 0" stroke="#16a34a" strokeWidth="3" strokeLinecap="round"/>
        <path d="M140 220 Q70 200 90 120 Q130 140 145 190" fill="#15803d"/>
        <path d="M145 150 Q50 120 80 40 Q130 70 155 120" fill="#16a34a"/>
        <path d="M165 80 Q100 40 140 -20 Q180 10 175 60" fill="#22c55e"/>
      </motion.svg>
    </>
  );

  // Timeline Data based on your exact projects and tech
  const journeyData = [
    {
      icon: <TreeIcon />,
      title: "Scaling Systems & E-commerce",
      date: "Present",
      description: "Developing comprehensive applications like the ERP Portal Student Hub with complex dashboard layouts. Simultaneously building Bloomwares, a custom product e-commerce platform integrating advanced front-end logic.",
      tags: ["React", "Tailwind CSS", "MERN", "Framer Motion"]
    },
    {
      icon: <SproutIcon />,
      title: "Professional Client Projects",
      date: "Early 2026",
      description: "Delivering secure, responsive business websites such as the Mahaveer Bouncers platform. Engineered and deployed the Crime Information Bureau web monitor across multiple Git repositories.",
      tags: ["JavaScript", "Firebase", "Git/GitHub", "Web Architecture"]
    },
    {
      icon: <SeedIcon />,
      title: "Cultivating the Stack & Creativity",
      date: "Foundation",
      description: "Deep diving into full-stack architecture. Exploring the intersection of coding and AI video generation tools to create cinematic designs and interactive user experiences.",
      tags: ["HTML/CSS", "AI Prompts", "UI/UX", "Problem Solving"]
    }
  ];

  return (
    <section className="relative w-full min-h-screen bg-[#050806] py-24 px-6 lg:px-20 overflow-hidden flex justify-center sticky top-0 z-40 shadow-[0_-20px_40px_rgba(0,0,0,0.9)]">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-green-900/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-green-900/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      
      {/* Decorative Elements */}
      <CornerPlants />
      <motion.div animate={{ y: [-15, 15, -15], opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/3 right-1/3 w-2 h-2 bg-green-400 rounded-full shadow-[0_0_12px_#4ade80] pointer-events-none" />
      <motion.div animate={{ y: [15, -15, 15], opacity: [0.1, 0.5, 0.1] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-1/2 left-1/4 w-1.5 h-1.5 bg-green-200 rounded-full shadow-[0_0_10px_#bbf7d0] pointer-events-none" />

      <div className="max-w-3xl w-full z-10 flex flex-col">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 flex flex-col items-center"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-green-500 font-medium tracking-wide flex items-center gap-2">
              <LeafIcon /> My Journey
            </span>
          </div>
          <h2 className="text-5xl font-bold text-white mb-4 tracking-tight">
            The <span className="text-green-500">Growth</span> Process
          </h2>
          <p className="text-gray-400 text-lg font-light max-w-lg mx-auto leading-relaxed">
            From planting the first seeds of code to cultivating full-stack solutions.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l-2 border-green-900/50 pl-8 md:pl-12 ml-4 md:ml-8 space-y-16">
          
          {journeyData.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative group"
            >
              {/* Glowing Timeline Node */}
              <div className="absolute w-10 h-10 bg-[#050806] border-2 border-green-500 rounded-full -left-[61px] md:-left-[77px] top-0 flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.4)] group-hover:scale-110 transition-transform duration-300">
                <div className="text-green-500 group-hover:text-green-400 transition-colors">
                  {item.icon}
                </div>
              </div>
              
              {/* Content Card (Glassmorphism) */}
              <div className="bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-2xl backdrop-blur-sm hover:border-green-500/30 hover:bg-white/[0.04] transition-all duration-300 shadow-lg shadow-black/20">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <h3 className="text-2xl font-bold text-white tracking-tight">{item.title}</h3>
                  <span className="inline-block px-3 py-1 bg-green-500/10 text-green-400 text-xs font-semibold rounded-full border border-green-500/20 w-fit">
                    {item.date}
                  </span>
                </div>
                
                <p className="text-gray-400 mt-2 leading-relaxed font-light text-[15px]">
                  {item.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {item.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-xs text-gray-500 bg-white/5 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
          
        </div>
      </div>
    </section>
  );
};

export default Journey;