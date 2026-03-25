import React, { useState, useEffect, useCallback } from 'react';
import { PlayCircle, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  {
    full: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
  },
  {
    full: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
  },
  {
    full: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
  },
];

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0);

  const goTo = useCallback((index) => {
    setActiveIndex((index + images.length) % images.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
      {/* Top row: heading + video badge */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-6">
        <h2 className="text-4xl md:text-5xl font-bold leading-tight max-w-xl">
          Your primary home might begin to feel left out.
        </h2>
        <div className="flex items-center gap-4 bg-white p-3 pr-6 rounded-full shadow-lg border border-zinc-100 cursor-pointer group hover:shadow-xl transition-shadow">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
              alt="Agent" 
              className="w-12 h-12 rounded-full object-cover border-2 border-white shadow"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <PlayCircle className="text-white w-6 h-6 drop-shadow-lg" />
            </div>
          </div>
          <p className="text-sm font-semibold max-w-[180px] leading-tight text-zinc-700">Each listing offers unique features, exceptional quality, and prime locations</p>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Large property image carousel */}
        <div className="lg:col-span-5 relative group rounded-2xl overflow-hidden shadow-xl min-h-[420px]">
          {images.map((img, i) => (
            <img
              key={i}
              src={img.full}
              alt={`Property ${i + 1}`}
              className={`w-full h-full object-cover absolute inset-0 transition-opacity duration-500 ${
                i === activeIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white/30 backdrop-blur-md rounded-full p-1.5 flex gap-2 border border-white/40 shadow-xl">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-colors ${
                  i === activeIndex ? 'border-[#00698C]' : 'border-white hover:border-[#00698C]'
                }`}
              >
                <img src={img.thumb} className="w-full h-full object-cover" alt={`View ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Middle: Text content box */}
        <div className="lg:col-span-4 bg-zinc-50 rounded-2xl p-8 flex flex-col justify-center border border-zinc-100">
          <h3 className="text-2xl md:text-3xl font-bold mb-3 text-zinc-900 leading-tight">Big things can happen in small spaces.</h3>
          <p className="text-zinc-500 mb-6 leading-relaxed text-sm">
            With thoughtful design and smart organization, you can maximize every inch, making room for creativity
          </p>
          <div>
            <button className="px-6 py-2.5 rounded-full border border-zinc-300 font-semibold text-sm hover:bg-zinc-900 hover:text-white transition-colors">
              Details
            </button>
          </div>
        </div>

        {/* Right: Small property card */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-4 flex flex-col border border-zinc-100">
          <div className="w-full rounded-xl overflow-hidden mb-3 flex-1">
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
              alt="Aesthetic home"
            />
          </div>
          <div className="text-center">
            <h4 className="text-base font-bold text-zinc-900 mb-2">Pricing Start at $256K</h4>
            <button className="w-full bg-zinc-900 hover:bg-zinc-800 text-white rounded-full py-2.5 px-4 font-semibold transition-colors flex justify-center items-center gap-2 text-sm">
              Explore Properties <ArrowRight className="w-4 h-4"/>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom row: subtitle + nav arrows */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-4">
        <p className="text-zinc-500 font-medium leading-relaxed max-w-xl text-sm">
          Whether it's creating a cozy corner for relaxation or transforming a small area into a workspace
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => goTo(activeIndex - 1)}
            className="w-10 h-10 rounded-full border-2 border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-zinc-400"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => goTo(activeIndex + 1)}
            className="w-10 h-10 rounded-full border-2 border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all text-zinc-400"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
