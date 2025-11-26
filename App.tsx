import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Blog from './components/Blog';
import FooterCTA from './components/FooterCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-purple-200 selection:text-purple-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Blog />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;