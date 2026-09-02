import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [image, setImage] = useState('');
  const [link, setLink] = useState('');
  const [tags, setTags] = useState('');
  
  // State to hold and display uploaded projects locally
  const [uploadedProjects, setUploadedProjects] = useState([]);

  useEffect(() => {
    if (localStorage.getItem('isAdmin') !== 'true') {
      navigate('/login');
    }

    // Load existing projects from localStorage if any
    const savedProjects = JSON.parse(localStorage.getItem('portfolioProjects')) || [];
    setUploadedProjects(savedProjects);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/');
  };

  const handleUploadProject = (e) => {
    e.preventDefault();
    const newProject = {
      title,
      description: desc,
      image,
      link,
      tags: tags.split(',').map(tag => tag.trim())
    };

    // Save to local state and localStorage
    const updatedProjects = [newProject, ...uploadedProjects];
    setUploadedProjects(updatedProjects);
    localStorage.setItem('portfolioProjects', JSON.stringify(updatedProjects));

    // Clear form inputs
    setTitle('');
    setDesc('');
    setImage('');
    setLink('');
    setTags('');

    alert("Project successfully published to your portfolio garden! 🌿");
  };

  const handleDeleteProject = (indexToDelete) => {
    const updatedProjects = uploadedProjects.filter((_, index) => index !== indexToDelete);
    setUploadedProjects(updatedProjects);
    localStorage.setItem('portfolioProjects', JSON.stringify(updatedProjects));
  };

  return (
    <div className="min-h-screen bg-[#050806] text-white p-5 sm:p-8 md:p-12 lg:px-24 py-20 font-sans">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        
        {/* Top Header & Logout */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/[0.02] border border-white/5 p-6 rounded-2xl backdrop-blur-xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-center sm:text-left">
            🌱 Admin <span className="text-green-500">Dashboard</span>
          </h1>
          <button 
            onClick={handleLogout} 
            className="w-full sm:w-auto px-5 py-2.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/20 transition-all"
          >
            Logout
          </button>
        </div>

        {/* Project Upload Form */}
        <form onSubmit={handleUploadProject} className="bg-white/[0.02] border border-white/5 p-6 sm:p-8 md:p-10 rounded-2xl flex flex-col gap-5 backdrop-blur-xl shadow-2xl">
          <h2 className="text-xl font-semibold mb-1">Upload New Project</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-xs sm:text-sm text-gray-300">Project Title</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e)=>setTitle(e.target.value)} 
                className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 py-3 text-sm sm:text-base text-white placeholder-gray-600 focus:outline-none focus:border-green-500 transition-all" 
                placeholder="e.g. AI SaaS App" 
                required 
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs sm:text-sm text-gray-300">Live Project Link</label>
              <input 
                type="url" 
                value={link} 
                onChange={(e)=>setLink(e.target.value)} 
                className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 py-3 text-sm sm:text-base text-white placeholder-gray-600 focus:outline-none focus:border-green-500 transition-all" 
                placeholder="https://..." 
                required 
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs sm:text-sm text-gray-300">Image URL (ImageKit / Cloudinary)</label>
            <input 
              type="url" 
              value={image} 
              onChange={(e)=>setImage(e.target.value)} 
              className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 py-3 text-sm sm:text-base text-white placeholder-gray-600 focus:outline-none focus:border-green-500 transition-all" 
              placeholder="https://ik.imagekit.io/..." 
              required 
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs sm:text-sm text-gray-300">Tags (Comma separated)</label>
            <input 
              type="text" 
              value={tags} 
              onChange={(e)=>setTags(e.target.value)} 
              className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 py-3 text-sm sm:text-base text-white placeholder-gray-600 focus:outline-none focus:border-green-500 transition-all" 
              placeholder="React, Node.js, Tailwind" 
              required 
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs sm:text-sm text-gray-300">Description</label>
            <textarea 
              rows="3" 
              value={desc} 
              onChange={(e)=>setDesc(e.target.value)} 
              className="w-full bg-[#050806]/50 border border-white/10 rounded-xl px-4 py-3 text-sm sm:text-base text-white placeholder-gray-600 focus:outline-none focus:border-green-500 resize-none transition-all" 
              placeholder="Short description..." 
              required
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="mt-4 bg-green-600 hover:bg-green-500 text-white font-medium py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(34,197,94,0.2)]"
          >
            Publish to Portfolio 🚀
          </button>
        </form>

        {/* Live Preview / Managed Projects Section */}
        <div className="flex flex-col gap-6 mt-4">
          <h3 className="text-xl font-bold border-b border-white/10 pb-2">Your Uploaded Projects Preview</h3>
          
          {uploadedProjects.length === 0 ? (
            <p className="text-gray-500 text-sm italic">No custom projects uploaded yet. Fill out the form above to add one!</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {uploadedProjects.map((proj, idx) => (
                <div key={idx} className="flex flex-col bg-white/[0.02] border border-white/5 p-4 rounded-xl relative group">
                  <div className="w-full aspect-[4/3] rounded-lg overflow-hidden mb-3">
                    <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="text-lg font-semibold text-white">{proj.title}</h4>
                  <p className="text-gray-400 text-xs mb-3 line-clamp-2">{proj.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.tags.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-gray-300">{t}</span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-auto">
                    <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-xs text-green-500 hover:underline">
                      View Live ↗
                    </a>
                    <button 
                      onClick={() => handleDeleteProject(idx)}
                      className="px-3 py-1 bg-red-500/10 text-red-400 text-xs rounded hover:bg-red-500/20 transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;