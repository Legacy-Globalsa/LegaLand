import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Ahmed Al-Rashidi',
      role: 'Real Estate Investor',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      text: 'Working with this team was a pleasure. They understood our vision and helped us find a property that exceeded our expectations. We couldn\'t have done it without them!',
    },
    {
      name: 'Maria Santos',
      role: 'International Investor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      text: 'LEGALAND made cross-border investing seamless. Their AI matching system recommended properties I wouldn\'t have found on my own, and the returns have been outstanding.',
    },
    {
      name: 'David Mitchell',
      role: 'Portfolio Manager',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      text: 'The data-driven insights and market analytics from LEGALAND have been invaluable for our fund. Their transparency and professionalism set them apart.',
    }
  ];

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const current = testimonials[activeIndex];

  return (
    <div className="py-28 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 leading-tight">What our clients say<br/>about us</h2>
          <div className="flex items-center gap-4 mt-6 md:mt-0">
            {/* Stacked avatars */}
            <div className="flex -space-x-3">
              {testimonials.map((t, i) => (
                <img key={i} src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full border-2 border-white object-cover shadow" />
              ))}
            </div>
            <div>
              <span className="font-bold text-zinc-900">More than <span className="text-zinc-900">500+</span></span>
              <p className="text-sm text-zinc-500 font-medium">Client Reviews</p>
            </div>
          </div>
        </div>

        {/* Testimonial card - side by side layout */}
        <div className="flex flex-col md:flex-row items-stretch bg-white rounded-[2rem] overflow-hidden border border-zinc-100 shadow-lg relative h-[420px]">
          {/* Left: Photo */}
          <div className="md:w-2/5 h-full shrink-0">
            <img 
              src={current.avatar} 
              alt={current.name} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Quote */}
          <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
            <Quote className="w-10 h-10 text-[#00698C]/20 mb-6" />
            <p className="text-xl md:text-2xl text-zinc-700 leading-relaxed font-medium mb-8">
              {current.text}
            </p>
            <div>
              <h4 className="font-bold text-zinc-900 text-lg">{current.name}</h4>
              <p className="text-sm text-zinc-500 font-medium">{current.role}</p>
            </div>
          </div>

          {/* Nav arrows */}
          <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-zinc-200 flex items-center justify-center hover:bg-white transition-colors shadow-md text-zinc-600 z-10">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-zinc-200 flex items-center justify-center hover:bg-white transition-colors shadow-md text-zinc-600 z-10">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeIndex ? 'bg-zinc-900 w-6' : 'bg-zinc-300'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
