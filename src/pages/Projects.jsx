import React from 'react';

const Projects = () => {
  // raw SVGs to avoid dependencies for leaf icons
  const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  );

  const projects = [
    {
      title: "🛡️ Bouncer Services",
      description: "A professional security services website with enquiry form and service showcase.",
      image: "https://images.unsplash.com/photo-1652739758426-56a564265f9e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNlY3VyaXR5JTIwZ3VhcmR8ZW58MHx8MHx8fDA%3D", // replace with your project image URL
      tags: ["HTML", "CSS", "JavaScript"],
      link: "#",
    },
    {
      title: "🛍️ Bloomwares",
      description: "E-commerce website for a modern shopping experience with product filters and cart.",
      image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGluayUyMGNoZXJyeSUyMGJsb3Nzb218ZW58MHx8MHx8fDA%3D", // replace with your project image URL
      tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      link: "#",
    },
    {
      title: "📊 Admin Dashboard",
      description: "Analytics dashboard with charts, statistics and real-time data visualization.",
      image: "https://images.unsplash.com/photo-1554098415-788601c80aef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWRtaW4lMjBwb3J0YWx8ZW58MHx8MHx8fDA%3D", // replace with your project image URL
      tags: ["React", "Chart.js", "Tailwind CSS"],
      link: "#",
    },
  ];

  return (
    <section className="relative w-full bg-[#050806] text-white p-6 md:p-12 lg:px-24 py-24 font-sans overflow-hidden">
      
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-12 z-10 relative">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative w-full mb-8 lg:mb-12">
          
          {/* Text Content */}
          <div className="flex flex-col gap-3 relative z-10 md:w-3/5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-green-500 font-medium tracking-wide flex items-center gap-2">
                My Projects <LeafIcon />
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-2 tracking-tight">
              Things I've Built <br />
              and <span className="text-green-500">Nurtured.</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl leading-relaxed mb-6 font-light">
              Every project is a step in my journey — solving problems and creating real impact.
            </p>
          </div>

          {/* Glowing Plant Element (Bigger & Responsive) */}
          <div className="absolute -top-10 -right-10 md:-top-24 md:-right-12 lg:-right-4 pointer-events-none opacity-40 md:opacity-100 z-0">
            <img 
              src="https://ik.imagekit.io/klckzpsqv/Untitled%20-%20August%2026,%202026%20at%2010.12.53%20(1).png" 
              alt="Glowing Plant" 
              className="w-72 sm:w-80 md:w-[400px] lg:w-[500px] h-auto object-contain drop-shadow-[0_0_50px_rgba(34,197,94,0.4)] mix-blend-screen"
            />
          </div>
        </div>

        {/* Filters/Tabs Section */}
        <div className="w-full relative z-10">
          <ul className="flex flex-wrap items-center gap-3 p-1 rounded-full border border-white/5 bg-white/[0.01]">
            <li className="relative">
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-green-500 text-white text-sm font-semibold transition-all">
                All Projects <LeafIcon />
              </button>
            </li>
            <li>
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-full text-gray-400 hover:text-white transition-all text-sm font-medium">
                Web Apps
              </button>
            </li>
            <li>
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-full text-gray-400 hover:text-white transition-all text-sm font-medium">
                Frontend
              </button>
            </li>
            <li>
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-full text-gray-400 hover:text-white transition-all text-sm font-medium">
                Full Stack
              </button>
            </li>
            <li>
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-full text-gray-400 hover:text-white transition-all text-sm font-medium">
                Others
              </button>
            </li>
          </ul>
        </div>

        {/* Projects Grid Section */}
        <div className="w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="flex flex-col bg-white/[0.02] border border-white/5 p-5 rounded-2xl group transition-all duration-300 hover:border-green-500/30 hover:bg-white/[0.04]">
                {/* Project Image */}
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-5">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                
                {/* Project Details */}
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-semibold text-white tracking-tight">{project.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-1 font-light">{project.description}</p>
                  
                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mt-1">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="px-3 py-1 bg-white/[0.04] border border-white/5 rounded-full text-xs text-gray-300 font-medium tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* View Project Link */}
                  <a href={project.link} className="flex items-center gap-1.5 mt-3 text-sm text-green-500 font-medium group-hover:text-green-400 transition-colors">
                    View Project 
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 transition-transform group-hover:translate-x-1">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Banner */}
        <div className="w-full mt-12 bg-white/[0.02] border border-white/5 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-center gap-5 relative z-10">
          <div className="flex items-center gap-4">
            <LeafIcon />
            <div className="flex flex-col gap-1">
              <h4 className="text-xl font-bold tracking-tight">More ideas are growing...</h4>
              <p className="text-gray-500 text-xs">Stay tuned for more exciting projects.</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-medium text-sm transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)]">
            View All Projects <LeafIcon />
          </button>
        </div>
      </div>
      
    </section>
  );
};

export default Projects;