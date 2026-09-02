import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Components & Pages
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Journey from './pages/Journey';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <SmoothScroll>
        <div className="min-h-screen bg-[#050806] text-white font-sans overflow-x-hidden selection:bg-green-500 selection:text-black">
          
          <Routes>
            {/* Main Portfolio Route */}
            <Route path="/" element={
              <>
                <Navbar />
                <main>
                  <Home />
                  <About />
                  <Skills />
                  <Projects />
                  <Journey />
                  <Contact />
                </main>
              </>
            } />

            {/* Secret Login Route */}
            <Route path="/login" element={<Login />} />

            {/* Admin Dashboard Route */}
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>

        </div>
      </SmoothScroll>
    </Router>
  );
}

export default App;