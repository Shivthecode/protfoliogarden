import React from 'react';

const Skills = () => {
  const skills = [
    "React", "Tailwind CSS", "Framer Motion", "Node.js", 
    "Express", "MongoDB", "Firebase", "Git & GitHub"
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">My Toolkit</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <div 
            key={index} 
            className="px-6 py-3 bg-[#0a100d] border border-[#65a30d]/30 rounded-full text-[#65a30d] font-medium shadow-[0_0_10px_rgba(101,163,13,0.1)] hover:bg-[#65a30d]/10 transition-colors cursor-default"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;