import React from 'react';
import { Globe, Menu } from 'lucide-react';
import Logo from '../assets/LegaLandLogo.png';

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-8 py-6 text-white flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
      <div className="flex items-center gap-2">
        <img src={Logo} alt="LegaLand" className="h-16 w-auto" />
      </div>

      <div className="hidden md:flex bg-white/10 backdrop-blur-md rounded-full px-8 py-3 items-center gap-8 border border-white/20">
        <a href="#" className="hover:text-white/80 transition-colors font-medium">Home</a>
        <a href="#about" className="hover:text-white/80 transition-colors font-medium">About Us</a>
        <a href="#properties" className="hover:text-white/80 transition-colors font-medium">Property List</a>
        <a href="#contact" className="hover:text-white/80 transition-colors font-medium">Contact Us</a>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 cursor-pointer hover:text-white/80 transition-colors">
          <Globe className="w-5 h-5" />
          <span className="font-medium">Eng</span>
        </div>
        <button className="bg-[#00698C] hover:bg-[#005570] text-white px-6 py-2.5 rounded-full font-medium transition-colors border border-white/20 shadow-lg shadow-black/20 hidden md:block">
          Sign Up
        </button>
        <button className="md:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
