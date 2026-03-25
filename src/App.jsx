import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import VisionMission from './components/VisionMission';
import Features from './components/Features';
import DiscoverValue from './components/DiscoverValue';
import Properties from './components/Properties';
import WhyChoose from './components/WhyChoose';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <VisionMission />
      <DiscoverValue />
      <Properties />
      <WhyChoose />
      <FAQ />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
