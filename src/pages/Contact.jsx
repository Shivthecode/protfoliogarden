import React from 'react';
import { Send } from 'lucide-react';

const Contact = () => {
  return (
    <section className="max-w-2xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-white mb-4 text-center">Let's Connect</h2>
      <p className="text-center text-gray-400 mb-12">Have a project in mind? Plant a seed in my inbox.</p>
      
      <form className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-md flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">Name</label>
          <input 
            type="text" 
            className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="John Doe"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">Email</label>
          <input 
            type="email" 
            className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="john@example.com"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-300">Message</label>
          <textarea 
            rows="5"
            className="w-full bg-black/20 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
            placeholder="Hello! I'd like to talk about..."
          ></textarea>
        </div>

        <button className="mt-2 flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3.5 rounded-lg transition-colors">
          Send Message <Send size={18} />
        </button>
      </form>
    </section>
  );
};

export default Contact;