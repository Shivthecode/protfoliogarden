import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  // --- Raw SVGs for Stability ---
  const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );

  const QuoteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#22c55e" stroke="none">
      <path d="M3 21c3 0 7-1 7-8V5H2v8h4c0 3-1 6-3 6v2zm12 0c3 0 7-1 7-8V5h-8v8h4c0 3-1 6-3 6v2z" />
    </svg>
  );

  // --- Tech Logos (24x24 Size) ---
  const JavaIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#f97316" strokeWidth="1.5">
      <path d="M18 10c0-3-5-3-5-3s-5 0-5 3c0 4 10 3 10 8 0 3-5 3-5 3s-5 0-5-3" />
      <path d="M6 14c0 4 6 6 12 2" stroke="#38bdf8"/>
      <path d="M10 2s1 2 1 4M14 2s1 2 1 4" stroke="#f43f5e"/>
    </svg>
  );
  
  const JSIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#eab308" />
      <text x="16" y="18" fontSize="11" fontWeight="bold" fill="#000" textAnchor="end" fontFamily="sans-serif">JS</text>
    </svg>
  );

  const ReactIcon = () => (
    <svg viewBox="-11.5 -10.23174 23 20.46348" width="26" height="26">
      <circle cx="0" cy="0" r="2.05" fill="#06b6d4"/>
      <g stroke="#06b6d4" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  );

  const TailwindIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#38bdf8" strokeWidth="2">
      <path d="M12 12c-2-2-4-3-6-3s-4 1-4 3 2 4 4 4 4-1 6-4zm0 0c2 2 4 3 6 3s4-1 4-3-2-4-4-4-4 1-6 4z" />
    </svg>
  );

  const NodeIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinejoin="round">
      <polygon points="12 2 22 8 22 16 12 22 2 16 2 8" />
      <path d="M12 22V12 M12 12L2 6 M12 12L22 6" strokeOpacity="0.5"/>
    </svg>
  );

  const ExpressIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
      <text x="12" y="15" fontSize="7" fontWeight="bold" fill="#fff" textAnchor="middle" fontFamily="sans-serif">express</text>
    </svg>
  );

  const MongoIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#22c55e" strokeWidth="2">
      <path d="M12 2c0 0-5 5-5 10a5 5 0 0 0 10 0c0-5-5-10-5-10z" />
      <line x1="12" y1="2" x2="12" y2="22" strokeOpacity="0.3"/>
    </svg>
  );

  const SQLIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#3b82f6" strokeWidth="1.5">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
  );

  const GithubIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" strokeWidth="1.5">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
    </svg>
  );

  const FirebaseIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M4 18L12 2l8 16L12 22z" fill="#f59e0b" fillOpacity="0.2"/>
      <path d="M4 18l4-10 4 4" stroke="#fbbf24"/>
    </svg>
  );

  const SplineIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#e879f9" strokeWidth="2">
      <rect x="5" y="5" width="14" height="14" rx="4" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  const PremiereIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#3b0764" />
      <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="#d8b4fe" strokeWidth="1"/>
      <text x="12" y="16" fontSize="10" fontWeight="bold" fill="#d8b4fe" textAnchor="middle" fontFamily="sans-serif">Pr</text>
    </svg>
  );

  const CapcutIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" strokeWidth="1.5">
      <polygon points="12 2 22 12 12 22 2 12" fill="#fff" fillOpacity="0.1"/>
      <path d="M8 12l4-4 4 4M12 16v-8" />
    </svg>
  );

  const VNIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24">
      <rect x="2" y="2" width="20" height="20" rx="6" fill="#fff" />
      <text x="12" y="16" fontSize="10" fontWeight="black" fill="#000" textAnchor="middle" fontFamily="sans-serif">VN</text>
    </svg>
  );

  // --- BIGGER Animated Butterfly Component ---
  const AnimatedButterfly = ({ top, left, right, bottom, delay = 0 }) => (
    <motion.div
      animate={{
        x: [0, -40, 30, -20, 20, 0],
        y: [0, -50, -20, -70, -30, 0],
        rotate: [-15, 20, -10, 15, -15]
      }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay }}
      className="absolute z-0 text-green-300 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)] opacity-60 pointer-events-none"
      style={{ top, left, right, bottom }}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M12 2C11.5 2 11 2.5 11 3V21C11 21.5 11.5 22 12 22C12.5 22 13 21.5 13 21V3C13 2.5 12.5 2 12 2Z" fillOpacity="0.5"/>
        <path d="M11 12C8 9 5 7 2 9C2 9 2 15 5 18C7 20 9 19 11 12Z"/>
        <path d="M13 12C16 9 19 7 22 9C22 9 22 15 19 18C17 20 15 19 13 12Z"/>
      </svg>
    </motion.div>
  );

  // --- Data Structure ---
  const skillSections = [
    {
      title: "Coding & Development",
      categories: [
        {
          subtitle: "Frontend & Languages",
          skills: [
            { name: "JavaScript", icon: <JSIcon /> },
            { name: "ReactJS", icon: <ReactIcon /> },
            { name: "Tailwind CSS", icon: <TailwindIcon /> },
            { name: "Java", icon: <JavaIcon /> },
          ]
        },
        {
          subtitle: "Backend & Databases",
          skills: [
            { name: "Node.js", icon: <NodeIcon /> },
            { name: "Express", icon: <ExpressIcon /> },
            { name: "MongoDB", icon: <MongoIcon /> },
            { name: "SQL", icon: <SQLIcon /> },
          ]
        },
        {
          subtitle: "Tools & Cloud",
          skills: [
            { name: "Git & GitHub", icon: <GithubIcon /> },
            { name: "Firebase", icon: <FirebaseIcon /> },
            { name: "Spline 3D", icon: <SplineIcon /> },
          ]
        }
      ]
    },
    {
      title: "Video Editing",
      categories: [
        {
          subtitle: "Creative & Production",
          skills: [
            { name: "Premiere Pro", icon: <PremiereIcon /> },
            { name: "CapCut", icon: <CapcutIcon /> },
            { name: "VN Editor", icon: <VNIcon /> },
          ]
        }
      ]
    }
  ];

  return (
    <section className="relative w-full min-h-screen bg-[#050806] flex items-center justify-center py-24 px-6 lg:px-20 overflow-hidden">
      
      {/* --- Ambient Background Effects & Plants --- */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-green-900/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      
      {/* Reduced Size and Side-Positioned Background Plant */}
      <motion.div 
        animate={{ y: [-15, 15, -15] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-0 translate-x-1/4 md:translate-x-1/3 w-64 md:w-80 lg:w-[450px] h-auto z-0 pointer-events-none opacity-30 mix-blend-screen"
      >
        <img 
          src="https://ik.imagekit.io/klckzpsqv/newplu.png?updatedAt=1787808396057" 
          alt="Side Ambient Plant" 
          className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(34,197,94,0.3)]"
        />
      </motion.div>
      
      {/* Moving Butterflies */}
      <AnimatedButterfly top="15%" right="15%" delay={0} />
      <AnimatedButterfly bottom="35%" left="8%" delay={2} />
      <AnimatedButterfly top="55%" right="40%" delay={4} />
      <AnimatedButterfly top="25%" left="35%" delay={1.5} />

      {/* Floating Glowing Fireflies */}
      <motion.div animate={{ y: [-20, 20, -20], x: [10, -10, 10], opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/4 left-1/4 w-2 h-2 bg-green-400 rounded-full shadow-[0_0_12px_#4ade80] pointer-events-none" />
      <motion.div animate={{ y: [15, -15, 15], x: [-15, 15, -15], opacity: [0.1, 0.5, 0.1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-green-200 rounded-full shadow-[0_0_10px_#bbf7d0] pointer-events-none" />
      <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute top-1/2 right-12 w-1 h-1 bg-yellow-200 rounded-full shadow-[0_0_8px_#fef08a] pointer-events-none" />
      
      {/* --- Main Content --- */}
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 z-10">
        
        {/* LEFT COLUMN: Sticky Info & Quote */}
        <div className="lg:col-span-4 flex flex-col justify-start relative">
          <div className="sticky top-28">
            
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm text-green-500 font-medium tracking-wide flex items-center gap-2">
                🌿 My Skills
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4 tracking-tight">
              Tools I use <br />
              to <span className="text-green-500">grow.</span>
            </h2>

            <p className="text-gray-400 text-base leading-relaxed mb-8 font-light">
              These are the technologies and tools I work with to bring ideas to life.
            </p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative bg-white/[0.02] border border-white/5 rounded-2xl p-6 lg:p-8 overflow-hidden shadow-[0_0_30px_rgba(34,197,94,0.05)] flex flex-col justify-between"
            >
              <div>
                <div className="mb-4"><QuoteIcon /></div>
                <p className="text-gray-300 font-medium leading-loose text-base lg:text-lg">
                  The more I learn,<br/>
                  the more I grow.<br/>
                  The more I build,<br/>
                  the more I impact.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/5 relative z-10">
                 <p className="text-[11px] text-gray-500 uppercase tracking-wider mb-3">🌱 Currently Cultivating</p>
                 <div className="flex flex-wrap gap-2">
                   <span className="px-2.5 py-1 bg-green-500/10 text-green-400 text-[10px] font-medium rounded-full border border-green-500/20">Three.js</span>
                   <span className="px-2.5 py-1 bg-green-500/10 text-green-400 text-[10px] font-medium rounded-full border border-green-500/20">Next.js</span>
                   <span className="px-2.5 py-1 bg-green-500/10 text-green-400 text-[10px] font-medium rounded-full border border-green-500/20">AI Tools</span>
                 </div>
              </div>
              
              <div className="absolute -bottom-2 -right-2 text-green-500/20 opacity-60 blur-[1px] pointer-events-none transform scale-125">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M12 22V10 M12 10C8 10 5 14 5 14 M12 10C16 10 19 14 19 14" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>

        {/* RIGHT COLUMN: Skills Grid */}
        <div className="lg:col-span-8 flex flex-col gap-10 mt-10 lg:mt-0 relative">
          
          <div className="relative z-10 flex flex-col gap-8">
            {skillSections.map((section, secIdx) => (
              <div key={secIdx} className="flex flex-col gap-6">
                
                <div className="w-full border-b border-white/10 pb-2">
                  <h3 className="text-xl font-bold text-white tracking-wide">{section.title}</h3>
                </div>

                {section.categories.map((category, catIdx) => (
                  <div key={catIdx} className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-green-500"></div>
                      <h4 className="text-gray-300 text-sm font-medium tracking-wide">{category.subtitle}</h4>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                      {category.skills.map((skill, idx) => (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.4, delay: idx * 0.1 }}
                          key={idx} 
                          className="flex flex-row sm:flex-col items-center sm:justify-center gap-3 sm:gap-0 p-3 sm:p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:border-green-500/30 transition-all duration-300 group relative overflow-hidden backdrop-blur-sm"
                        >
                          <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          
                          {/* Tech Icon */}
                          <div className="sm:mb-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform duration-300 relative z-10">
                            {skill.icon}
                          </div>
                          
                          {/* Tech Name */}
                          <h5 className="text-white font-medium text-[13px] relative z-10">{skill.name}</h5>
                        </motion.div>
                      ))}
                    </div>

                  </div>
                ))}
              </div>
            ))}
          </div>
          
        </div>
      </div>

      {/* FOOTER TEXT */}
      <div className="absolute bottom-4 w-full text-center flex flex-col items-center gap-1 z-10 pointer-events-none">
        <p className="text-gray-400 text-xs tracking-widest flex items-center gap-2">
          <LeafIcon /> Every skill is a seed.
        </p>
        <p className="text-gray-500 text-[9px] tracking-wider uppercase">
          Consistency is the water. Projects are the sunlight. 🌿
        </p>
      </div>

    </section>
  );
};

export default Skills;