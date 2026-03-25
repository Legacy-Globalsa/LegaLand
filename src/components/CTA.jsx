import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <div className="relative overflow-hidden">
      {/* Main CTA */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Saudi skyline" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Ready to Make Your Dream Property a Reality?
          </h2>
          <p className="text-white/70 text-lg font-medium leading-relaxed mb-10 max-w-2xl mx-auto">
            Explore a curated selection of properties that align with your vision and goals.
          </p>
          <button className="bg-white hover:bg-zinc-100 text-zinc-900 rounded-full py-4 px-8 font-semibold transition-colors shadow-xl flex items-center gap-2 mx-auto text-lg">
            Get Started <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
