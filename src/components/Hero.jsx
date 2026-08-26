import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, ChevronDown } from 'lucide-react';

const Hero = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    let scrollTimeout;
    let slowdownInterval;
    const video = videoRef.current;

    const handleScroll = () => {
      if (!video) return;

      // Jab scroll ho raha ho, purane timers clear kar do
      clearTimeout(scrollTimeout);
      clearInterval(slowdownInterval);

      // Video ko fast speed (1.2) par smooth play karo
      if (video.paused) {
        video.play().catch(e => console.log("Playing..."));
      }
      video.playbackRate = 1.2; 

      // Jab scroll ruk jaye, toh turant mat roko
      scrollTimeout = setTimeout(() => {
        let currentSpeed = video.playbackRate;
        
        // Dheere-dheere speed kam karo (Slow motion effect)
        slowdownInterval = setInterval(() => {
          currentSpeed -= 0.15; // Speed decrease factor
          
          if (currentSpeed <= 0.2) {
            // Speed bohot kam ho jaye tab pause karo
            clearInterval(slowdownInterval);
            if (!video.paused) video.pause();
          } else {
            video.playbackRate = currentSpeed;
          }
        }, 60); // Har 60ms mein speed kam hogi

      }, 150); // Scroll rukne ke 150ms baad slow motion shuru hoga
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
      clearInterval(slowdownInterval);
    };
  }, []);

  // Raw SVG components to bypass Vite caching bugs
  const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
      <path d="M9 18c-4.51 2-5-2-7-2"/>
    </svg>
  );

  const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
    </svg>
  );

  const TwitterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
    </svg>
  );

  const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );

  // Faster Butterfly Animation
  const AnimatedButterfly = () => (
    <motion.div
      animate={{
        x: [0, -30, 20, -50, 40, 0],
        y: [0, -40, -80, -20, -60, 0],
        rotate: [-10, 15, -15, 20, -10]
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} // Speed up (12 -> 8)
      className="absolute z-20 text-green-300 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)] opacity-70 pointer-events-none"
      style={{ top: '40%', right: '20%' }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M12 2C11.5 2 11 2.5 11 3V21C11 21.5 11.5 22 12 22C12.5 22 13 21.5 13 21V3C13 2.5 12.5 2 12 2Z" fillOpacity="0.5"/>
        <path d="M11 12C8 9 5 7 2 9C2 9 2 15 5 18C7 20 9 19 11 12Z"/>
        <path d="M13 12C16 9 19 7 22 9C22 9 22 15 19 18C17 20 15 19 13 12Z"/>
      </svg>
    </motion.div>
  );

  // New Vine (Ped ki bel) Component under the video
  const BaseVines = () => (
    <svg className="absolute -bottom-2 w-[110%] h-24 text-green-900/60 drop-shadow-[0_0_15px_rgba(34,197,94,0.15)] pointer-events-none z-20" viewBox="0 0 500 100" preserveAspectRatio="none">
      <path d="M0,80 Q50,30 100,65 T200,45 T300,75 T400,35 T500,65 L500,120 L0,120 Z" fill="currentColor" opacity="0.4" />
      <path d="M-20,100 Q80,60 150,85 T300,70 T450,95 T520,75 L520,130 L-20,130 Z" fill="currentColor" opacity="0.6" />
      <path d="M40,55 C30,35 60,35 50,55 C40,65 30,65 40,55 Z" fill="#16a34a" opacity="0.8" />
      <path d="M120,75 C110,55 140,55 130,75 C120,85 110,85 120,75 Z" fill="#22c55e" opacity="0.7" />
      <path d="M230,55 C220,35 250,35 240,55 C230,65 220,65 230,55 Z" fill="#15803d" opacity="0.9" />
      <path d="M330,85 C320,65 350,65 340,85 C330,95 320,95 330,85 Z" fill="#16a34a" opacity="0.8" />
      <path d="M420,45 C410,25 440,25 430,45 C420,55 410,55 420,45 Z" fill="#22c55e" opacity="0.7" />
    </svg>
  );

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-[#050806] overflow-hidden px-6 lg:px-20 pt-24 pb-12">
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left Column: Text and Calls to Action */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-5"
        >
          <p className="text-xl text-gray-300 italic font-light tracking-wide">
            Hi, I'm <span className="text-green-500 not-italic">🌿</span>
          </p>
          
          <div className="flex flex-col">
            <h1 className="text-6xl md:text-[5rem] font-bold text-white tracking-tight leading-none mb-2">
              SHIVANSH
            </h1>
            <h2 className="text-4xl md:text-5xl font-light text-gray-300 tracking-wide">
              I <span className="text-green-500 font-bold">GROW</span> IDEAS
              <br />
              INTO REALITY
            </h2>
          </div>

          {/* Minimalist Divider */}
          <div className="w-16 h-[2px] bg-green-500/50 my-2"></div>

          <p className="text-gray-400 text-lg max-w-md leading-relaxed font-light">
            A passionate Full Stack Developer who loves building beautiful digital experiences.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-5 mt-4">
            <button className="flex items-center gap-2 px-7 py-3 bg-green-600 hover:bg-green-500 text-white font-medium rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
              Explore My Work <span className="text-lg">🌿</span>
            </button>
            <button className="flex items-center gap-2 px-7 py-3 border border-gray-600 hover:border-green-500 hover:text-green-400 text-gray-300 font-medium rounded-lg transition-all duration-300">
              Download Resume <Download size={18} />
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-8">
            <p className="text-gray-500 text-sm mb-4 font-light tracking-wider">Find me on</p>
            <div className="flex gap-4">
              {[
                { icon: <GithubIcon />, link: "#" }, 
                { icon: <LinkedinIcon />, link: "#" },
                { icon: <TwitterIcon />, link: "#" },
                { icon: <InstagramIcon />, link: "#" }
              ].map((Social, index) => (
                <a 
                  key={index}
                  href={Social.link}
                  className="w-11 h-11 rounded-full border border-gray-700/80 flex items-center justify-center text-gray-400 hover:text-green-400 hover:border-green-500 hover:bg-green-500/10 transition-all duration-300"
                >
                  {Social.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hero Video (The Flowing Plant) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center items-center h-[400px] md:h-[550px] mt-12 lg:mt-0"
        >
          {/* Glowing Ambient Circle Backdrop */}
          <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full border border-green-500/30 shadow-[0_0_80px_rgba(34,197,94,0.15)] pointer-events-none"></div>
          
          {/* Video with ref for speed control and mask for edges (autoPlay removed so scroll triggers it) */}
          <video 
            ref={videoRef}
            loop 
            muted 
            playsInline
            className="relative z-10 w-full h-full object-contain mix-blend-screen pointer-events-none"
            style={{
              maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 65%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 65%)'
            }}
          >
            <source src="https://ik.imagekit.io/klckzpsqv/new_video_upload.mp4" />
          </video>
          
          {/* Jadd/Bel Graphic Base */}
          <BaseVines />

          {/* Animated Butterfly */}
          <AnimatedButterfly />

          {/* Faster floating 'firefly' / magical particles */}
          <motion.div 
            animate={{ y: [-10, 10, -10], opacity: [0.5, 1, 0.5] }} 
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/4 w-2 h-2 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,1)] pointer-events-none"
          />
          <motion.div 
            animate={{ y: [15, -15, 15], x: [-5, 5, -5], opacity: [0.3, 0.8, 0.3] }} 
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 bg-green-200 rounded-full shadow-[0_0_10px_rgba(187,247,208,1)] pointer-events-none"
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.2, 1, 0.2] }} 
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            className="absolute top-1/2 right-12 w-1 h-1 bg-yellow-200 rounded-full shadow-[0_0_8px_rgba(253,224,71,1)] pointer-events-none"
          />
          <motion.div 
            animate={{ y: [0, -20, 0], x: [0, 15, 0], opacity: [0, 0.8, 0] }} 
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-green-300 rounded-full shadow-[0_0_8px_rgba(134,239,172,1)] pointer-events-none"
          />
          <motion.div 
            animate={{ y: [-20, 20, -20], x: [10, -10, 10], opacity: [0.4, 1, 0.4] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-1/3 w-1 h-1 bg-white rounded-full shadow-[0_0_6px_rgba(255,255,255,0.8)] pointer-events-none"
          />
        </motion.div>

      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 z-20 cursor-pointer hover:text-green-500 transition-colors"
      >
        <div className="w-6 h-10 border border-current rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-2 bg-current rounded-full"
          />
        </div>
        <span className="text-[10px] uppercase font-medium tracking-[0.2em]">Scroll Down</span>
        <ChevronDown size={14} className="animate-bounce" />
      </motion.div>

    </section>
  );
};

export default Hero;