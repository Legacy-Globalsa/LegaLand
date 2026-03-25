import React from 'react';
import { Search } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative w-full flex flex-col">
      {/* Hero Image Section */}
      <div className="relative w-full min-h-[85vh] flex items-center rounded-b-[40px] overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Modern Saudi real estate" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-8 pt-32 pb-40 flex flex-col items-start w-full">
          <div className="flex gap-3 mb-8">
            <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold tracking-wide hover:bg-white/25 transition-colors cursor-pointer">House</span>
            <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold tracking-wide hover:bg-white/25 transition-colors cursor-pointer">Apartment</span>
            <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold tracking-wide hover:bg-white/25 transition-colors cursor-pointer">Residential</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white max-w-3xl leading-[1.08] mb-8" style={{textShadow: '0 2px 20px rgba(0,0,0,0.5)'}}>
            Connecting Global Investors with Saudi Real Estate.
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed" style={{textShadow: '0 1px 10px rgba(0,0,0,0.5)'}}>
            Part of Legacy Global Commercial Services Co., LEGALAND bridges the gap between buyers, investors, and real estate companies globally. Empowering clients to invest confidently.
          </p>
        </div>
      </div>

      {/* Search Bar - overlapping hero bottom */}
      <div className="relative z-20 container mx-auto px-4 md:px-8 -mt-20">
        <div className="w-full max-w-5xl mx-auto bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-zinc-100">
          <h3 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
            <Search className="text-[#00698C] w-6 h-6" /> Find the best place
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-zinc-500 mb-2">Looking for</label>
              <select className="bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-800 outline-none focus:ring-2 focus:ring-[#00698C]/20 transition-all font-medium appearance-none">
                <option>Enter type</option>
                <option>Villa</option>
                <option>Apartment</option>
                <option>Commercial</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-zinc-500 mb-2">Price</label>
              <select className="bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-800 outline-none focus:ring-2 focus:ring-[#00698C]/20 transition-all font-medium appearance-none">
                <option>Price Range</option>
                <option>$100k - $500k</option>
                <option>$500k - $1M</option>
                <option>$1M+</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-semibold text-zinc-500 mb-2">Locations</label>
              <select className="bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-800 outline-none focus:ring-2 focus:ring-[#00698C]/20 transition-all font-medium appearance-none">
                <option>Riyadh</option>
                <option>Jeddah</option>
                <option>Dubai</option>
                <option>Manila</option>
              </select>
            </div>
            <div className="flex flex-col justify-end">
              <button className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl px-6 py-3 font-semibold transition-colors h-[50px] shadow-lg flex justify-center items-center gap-2">
                Search Properties
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-100">
            <span className="text-sm font-semibold text-zinc-500">Filter:</span>
            {['Saudi Arabia', 'Philippines', 'International', 'Premium ROI'].map((filter) => (
              <button key={filter} className="text-sm font-medium px-4 py-1.5 rounded-full border border-zinc-200 text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300 transition-colors">
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
