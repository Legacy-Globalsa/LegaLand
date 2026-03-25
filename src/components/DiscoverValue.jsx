import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';

export default function DiscoverValue() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Map Side */}
        <div className="relative rounded-[2rem] overflow-hidden shadow-xl h-[500px] bg-zinc-100 border border-zinc-200">
          <iframe
            title="LEGALAND Office Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.9!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnMzEuMSJF!5e0!3m2!1sen!2ssa!4v1600000000000"
            className="w-full h-full border-0"
            allowFullScreen=""
            loading="lazy"
          />
          {/* Pin overlay */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="relative">
              <div className="absolute -top-2 -left-2 w-10 h-10 bg-[#00698C]/20 rounded-full animate-ping"></div>
              <MapPin className="w-6 h-6 text-[#00698C] relative z-10 drop-shadow-lg" />
            </div>
          </div>

          {/* Label overlay */}
          <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-zinc-100 max-w-xs">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-[#00698C] rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-[#00698C] uppercase tracking-widest">Dream Home</span>
            </div>
            <p className="text-sm text-zinc-600 font-medium">Explore properties across Saudi Arabia, the Philippines, and global markets.</p>
          </div>
        </div>

        {/* Content Side */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 leading-tight mb-6">
            Discover Properties with the Best Value
          </h2>
          <p className="text-lg text-zinc-500 font-medium leading-relaxed mb-8">
            From minimalist interiors to compact solutions, access premium investment opportunities across Saudi Arabia and international markets. LEGALAND leverages AI and innovation to match you with properties that align with your financial goals, ensuring transparency and maximum returns.
          </p>
          <ul className="space-y-4 mb-10">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#00698C]/10 flex items-center justify-center mt-0.5 shrink-0">
                <div className="w-2 h-2 rounded-full bg-[#00698C]"></div>
              </div>
              <span className="text-zinc-700 font-medium">Global real estate network with trusted partners in 150+ cities</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#00698C]/10 flex items-center justify-center mt-0.5 shrink-0">
                <div className="w-2 h-2 rounded-full bg-[#00698C]"></div>
              </div>
              <span className="text-zinc-700 font-medium">AI-driven investor-property matching system for high-value ROI</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[#00698C]/10 flex items-center justify-center mt-0.5 shrink-0">
                <div className="w-2 h-2 rounded-full bg-[#00698C]"></div>
              </div>
              <span className="text-zinc-700 font-medium">Transparent, secure, and simplified investment process</span>
            </li>
          </ul>
          <div>
            <button className="bg-[#00698C] hover:bg-[#005570] text-white rounded-full py-3.5 px-8 font-semibold transition-colors shadow-lg shadow-[#00698C]/20 flex items-center gap-2">
              Find Newest Properties <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
