import React from 'react';
import Hero from '../components/Hero';

const Home = () => {
  return (
    <main className="w-full">
      {/* 
        When we build this Hero component, we will focus on a rich 
        blue color theme rather than a bright white shade to keep 
        the aesthetic moody and vibrant. 
      */}
      <Hero />
      
      {/* Other homepage sections can go below the Hero */}
      {/* <FeaturedProjects /> */}
    </main>
  );
};

export default Home;