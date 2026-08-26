import React from 'react';

const Journey = () => {
  return (
    <section className="max-w-3xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-white mb-16 text-center">The Growth Process</h2>
      
      <div className="relative border-l-2 border-blue-900/50 pl-8 ml-4 space-y-12">
        {/* Timeline Item */}
        <div className="relative">
          <div className="absolute w-4 h-4 bg-blue-500 rounded-full -left-[41px] top-1 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
          <h3 className="text-xl font-bold text-white">Full-Stack Development</h3>
          <span className="text-sm text-cyan-400 font-medium">Present</span>
          <p className="text-gray-400 mt-3 leading-relaxed">
            Building robust web applications, optimizing user interfaces, and expanding my digital portfolio.
          </p>
        </div>
        
        {/* Add more timeline items here following the same structure */}
      </div>
    </section>
  );
};

export default Journey;