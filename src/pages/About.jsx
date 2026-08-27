import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  // --- Raw SVGs for Stability & Exact Match ---
  const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );

  const CodeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
  );

  const BulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e5e7eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.2 1.5 1.5 2.5"></path>
      <path d="M9 18h6"></path>
      <path d="M10 22h4"></path>
    </svg>
  );

  const MonitorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
      <line x1="8" y1="21" x2="16" y2="21"></line>
      <line x1="12" y1="17" x2="12" y2="21"></line>
    </svg>
  );

  const BookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  );

  const TargetIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="6"></circle>
      <circle cx="12" cy="12" r="2"></circle>
    </svg>
  );

  const QuoteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#22c55e" stroke="none">
      <path d="M3 21c3 0 7-1 7-8V5H2v8h4c0 3-1 6-3 6v2zm12 0c3 0 7-1 7-8V5h-8v8h4c0 3-1 6-3 6v2z" />
    </svg>
  );

  // --- Image Ke Peeche Wali Leaves (New Component) ---
  const BackgroundLeaves = () => (
    <>
      {/* Left Glowing Plant Branch */}
      <motion.svg
        animate={{ rotate: [-3, 3, -3], transformOrigin: 'bottom center' }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-16 md:-left-24 top-1/4 w-32 md:w-48 h-auto z-0 drop-shadow-[0_0_20px_rgba(34,197,94,0.3)] pointer-events-none"
        viewBox="0 0 200 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M150 300 Q120 150 180 0" stroke="#16a34a" strokeWidth="4" strokeLinecap="round"/>
        <path d="M140 220 Q70 200 90 120 Q130 140 145 190" fill="#15803d"/>
        <path d="M145 150 Q50 120 80 40 Q130 70 155 120" fill="#16a34a"/>
        <path d="M165 80 Q100 40 140 -20 Q180 10 175 60" fill="#22c55e"/>
      </motion.svg>

      {/* Right Glowing Plant Branch */}
      <motion.svg
        animate={{ rotate: [3, -3, 3], transformOrigin: 'bottom center' }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -right-16 md:-right-24 bottom-16 w-28 md:w-40 h-auto z-0 drop-shadow-[0_0_20px_rgba(34,197,94,0.3)] pointer-events-none"
        viewBox="0 0 200 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M50 300 Q80 150 20 0" stroke="#16a34a" strokeWidth="4" strokeLinecap="round"/>
        <path d="M60 220 Q130 200 110 120 Q70 140 55 190" fill="#15803d"/>
        <path d="M55 150 Q150 120 120 40 Q70 70 45 120" fill="#16a34a"/>
        <path d="M35 80 Q100 40 60 -20 Q20 10 25 60" fill="#22c55e"/>
      </motion.svg>

      {/* Base Foliage behind image bottom */}
      <svg className="absolute -bottom-10 -inset-x-12 w-[calc(100%+6rem)] h-32 z-0 text-green-900/30 pointer-events-none" viewBox="0 0 500 100" preserveAspectRatio="none">
        <path d="M40,65 C30,45 60,45 50,65 C40,75 30,75 40,65 Z" fill="#15803d" opacity="0.8" />
        <path d="M120,85 C110,65 140,65 130,85 C120,95 110,95 120,85 Z" fill="#16a34a" opacity="0.7" />
        <path d="M380,85 C370,65 400,65 390,85 C380,95 370,95 380,85 Z" fill="#16a34a" opacity="0.6" />
        <path d="M450,55 C440,35 470,35 460,55 C450,65 440,65 450,55 Z" fill="#22c55e" opacity="0.5" />
      </svg>

      {/* Magical Floating Particles */}
      <motion.div animate={{ y: [-15, 15, -15], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-1/4 -left-8 w-2 h-2 bg-green-300 rounded-full shadow-[0_0_10px_#86efac] z-0" />
      <motion.div animate={{ y: [15, -15, 15], opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-1/3 -right-6 w-1.5 h-1.5 bg-yellow-200 rounded-full shadow-[0_0_10px_#fef08a] z-0" />
      <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.5, 0.1] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} className="absolute top-10 right-10 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_#ffffff] z-0" />
    </>
  );

  return (
    <section className="relative w-full min-h-screen bg-[#050806] flex items-center justify-center py-24 px-6 lg:px-20 overflow-hidden">
      
      <div className="max-w-7xl w-full flex flex-col gap-16 z-10">
        
        {/* TOP SECTION: Text and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
          
          {/* LEFT COLUMN: Text & Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Header Tag */}
            <div className="flex items-center gap-2 mb-6">
              <span className="text-sm text-green-500 font-medium tracking-wide flex items-center gap-2">
                🌿 About Me
              </span>
            </div>

            {/* Title */}
            <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6 tracking-tight">
              Let me introduce <br />
              <span className="text-green-500">myself.</span>
            </h2>

            {/* Description */}
            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl font-light">
              I'm Shivansh, a Full Stack Developer who believes in continuous learning and building meaningful solutions. Every day is a step towards growing my garden of skills and experiences.
            </p>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              
              {/* Card 1 */}
              <div className="bg-white/[0.02] border border-white/5 hover:border-green-500/30 p-6 rounded-2xl transition-all duration-300 group">
                <div className="mb-4 text-green-500"><LeafIcon /></div>
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-green-400 transition-colors">Curious Learner</h3>
                <p className="text-gray-500 text-sm leading-relaxed">I love exploring new technologies and turning curiosity into real-world solutions.</p>
              </div>

              {/* Card 2 */}
              <div className="bg-white/[0.02] border border-white/5 hover:border-green-500/30 p-6 rounded-2xl transition-all duration-300 group">
                <div className="mb-4"><CodeIcon /></div>
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-green-400 transition-colors">Problem Solver</h3>
                <p className="text-gray-500 text-sm leading-relaxed">I enjoy solving complex problems and building efficient, scalable applications.</p>
              </div>

              {/* Card 3 */}
              <div className="bg-white/[0.02] border border-white/5 hover:border-green-500/30 p-6 rounded-2xl transition-all duration-300 group">
                <div className="mb-4"><BulbIcon /></div>
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-green-400 transition-colors">Creative Thinker</h3>
                <p className="text-gray-500 text-sm leading-relaxed">I believe in clean design, great user experience and writing clean, maintainable code.</p>
              </div>

              {/* Card 4 */}
              <div className="bg-white/[0.02] border border-white/5 hover:border-green-500/30 p-6 rounded-2xl transition-all duration-300 group">
                <div className="mb-4 text-green-500"><LeafIcon /></div>
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-green-400 transition-colors">Consistent Builder</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Consistency is my super power. I keep showing up and keep building, every single day.</p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT COLUMN: Image & Quote */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative flex items-center justify-center lg:justify-end mt-16 lg:mt-0"
          >
            {/* WRAPPER DIV for Image and Leaves Layering */}
            <div className="relative w-full max-w-[400px]">
              
              {/* Leaves positioned behind the image (z-0) */}
              <BackgroundLeaves />
              
              {/* Image Container (z-10 ensures it stays above the leaves) */}
              <div className="relative z-10 w-full aspect-[4/5] rounded-[2rem] border border-green-500/20 overflow-hidden shadow-[0_0_40px_rgba(34,197,94,0.15)] bg-[#050806]">
                <img 
                  src="https://ik.imagekit.io/klckzpsqv/shivwithai.jpg" 
                  alt="Shivansh - Full Stack Developer" 
                  className="w-full h-full object-cover"
                />
                
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050806] via-transparent to-transparent opacity-90"></div>

                {/* Quote Box overlaying the image */}
                <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                  <div className="flex gap-4">
                    <div className="mt-1"><QuoteIcon /></div>
                    <p className="text-gray-300 text-sm leading-relaxed font-medium">
                      Just like a garden needs time to grow, so does success.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
          
        </div>

        {/* BOTTOM SECTION: Stats Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full bg-white/[0.02] border border-green-900/30 rounded-3xl p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y sm:divide-y-0 md:divide-x divide-white/10">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center justify-center text-center pt-4 sm:pt-0">
              <div className="mb-3 text-green-500"><LeafIcon /></div>
              <h4 className="text-3xl font-bold text-white mb-1">500+</h4>
              <p className="text-gray-500 text-sm">Hours of Coding</p>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center justify-center text-center pt-8 sm:pt-0">
              <div className="mb-3"><MonitorIcon /></div>
              <h4 className="text-3xl font-bold text-white mb-1">10+</h4>
              <p className="text-gray-500 text-sm">Projects Built</p>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center justify-center text-center pt-8 sm:pt-0">
              <div className="mb-3"><BookIcon /></div>
              <h4 className="text-3xl font-bold text-white mb-1">5+</h4>
              <p className="text-gray-500 text-sm">Technologies</p>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center justify-center text-center pt-8 sm:pt-0">
              <div className="mb-3"><TargetIcon /></div>
              <h4 className="text-3xl font-bold text-white mb-1">1</h4>
              <p className="text-gray-500 text-sm">Goal<br/><span className="text-[11px] font-light">To grow and create impact</span></p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;