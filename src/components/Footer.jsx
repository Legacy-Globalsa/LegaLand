import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import Logo from '../assets/LegaLandLogo.png';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white" id="contact">
      {/* Top banner */}
      <div className="bg-[#00698C] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">Discover Nature's <span className="text-white/80">Wonders</span><br/>with Expert Guidance</h3>
            </div>
            <div className="flex flex-col gap-2 md:items-end">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-white/80 shrink-0" />
                <span className="text-white/90 font-medium text-sm">Near Al Mutlaq Hotel, King Abdulaziz Rd, Kingdom of Saudi Arabia</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-white/80 shrink-0" />
                <span className="text-white font-semibold">(+966) 50-360-2359</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 pb-12 border-b border-zinc-800">
          {/* Left links */}
          <div className="flex gap-8 text-sm font-medium">
            {['Home', 'About', 'Properties', 'Services'].map(link => (
              <a key={link} href="#" className="text-zinc-400 hover:text-white transition-colors">{link}</a>
            ))}
          </div>
          
          {/* Center logo */}
          <div className="flex items-center gap-2">
            <img src={Logo} alt="LegaLand" className="h-27 w-auto brightness-0 invert" />
          </div>

          {/* Right links */}
          <div className="flex gap-8 text-sm font-medium">
            {['Gallery', 'FAQ', 'Pricing', 'Contact'].map(link => (
              <a key={link} href="#" className="text-zinc-400 hover:text-white transition-colors">{link}</a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-4">
          <p className="text-zinc-500 text-sm font-medium">
            © 2025 LegaLand. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
