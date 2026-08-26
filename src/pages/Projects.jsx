import React from 'react';
import { ExternalLink, Code } from 'lucide-react';

const Projects = () => {
  const projects = [
    { 
      title: "ERP Portal Student Hub", 
      desc: "A comprehensive administrative dashboard featuring functional navigation and a responsive two-column layout." 
    },
    { 
      title: "Crime Information Bureau", 
      desc: "A dedicated web monitor application with distributed source management across multiple repositories." 
    },
    { 
      title: "bloomwares", 
      desc: "A custom e-commerce personalization platform designed for customizing t-shirts, mugs, and phone cases." 
    },
    { 
      title: "Mahaveer Bouncers", 
      desc: "A professional business website developed for elite private security and bouncer services." 
    }
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">Cultivated Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, idx) => (
          <div key={idx} className="bg-white/5 p-8 rounded-2xl border border-blue-900/30 hover:border-blue-500/50 transition-all duration-300 group">
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{proj.title}</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">{proj.desc}</p>
            <div className="flex gap-6">
              <button className="text-sm text-cyan-400 flex items-center gap-2 hover:text-cyan-300 transition-colors">
                {/* Changed Github to Code here */}
                <Code size={16}/> Source Code
              </button>
              <button className="text-sm text-blue-400 flex items-center gap-2 hover:text-blue-300 transition-colors">
                <ExternalLink size={16}/> Live Preview
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;