import React from 'react';

// Import Components
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Journey from './pages/Journey';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#050806] text-white font-sans overflow-x-hidden">
      <Navbar />
      
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}

export default App;