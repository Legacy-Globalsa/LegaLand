import React, { useEffect, useRef } from 'react';
import { Eye, Target, Compass, TrendingUp } from 'lucide-react';

function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('opacity-100', 'translate-y-0');
          el.classList.remove('opacity-0', 'translate-y-8');
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function RevealDiv({ children, className = '', delay = 0 }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`opacity-0 translate-y-8 transition-all duration-700 ease-out ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function VisionMission() {
  return (
    <div className="py-28 bg-gradient-to-br from-[#00698C]/5 via-white to-[#8E9295]/5 relative overflow-hidden" id="about">
      {/* Animated floating shapes */}
      <div className="absolute top-10 right-20 w-72 h-72 bg-[#00698C]/8 rounded-full blur-[80px] animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-56 h-56 bg-[#8E9295]/10 rounded-full blur-[60px] animate-[pulse_3s_ease-in-out_infinite]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#00698C]/5 rounded-full"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-[#00698C]/5 rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealDiv className="text-center mb-20">
          <span className="text-[#00698C] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Our Purpose</span>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6">Vision & Mission</h2>
        </RevealDiv>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          {/* Vision */}
          <RevealDiv delay={100}>
            <div className="relative group h-full">
              <div className="absolute -inset-1 bg-gradient-to-br from-[#00698C]/20 to-transparent rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
              <div className="relative bg-white border border-[#00698C]/10 rounded-[32px] p-10 shadow-sm group-hover:shadow-2xl transition-all duration-500 h-full overflow-hidden">
                {/* Decorative corner image */}
                <div className="absolute top-0 right-0 w-40 h-40 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500">
                  <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover rounded-bl-[60px]" alt="" />
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00698C] to-[#004d66] flex items-center justify-center mb-8 shadow-lg shadow-[#00698C]/30 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 mb-4">Our Vision</h3>
                <p className="text-zinc-600 text-lg leading-relaxed font-medium">
                  "To become the leading global platform connecting investors and real estate opportunities, fostering growth and trust in the Saudi and international property markets."
                </p>
                {/* Bottom accent bar */}
                <div className="mt-8 h-1 w-16 bg-gradient-to-r from-[#00698C] to-transparent rounded-full group-hover:w-32 transition-all duration-500"></div>
              </div>
            </div>
          </RevealDiv>

          {/* Mission */}
          <RevealDiv delay={250}>
            <div className="relative group h-full">
              <div className="absolute -inset-1 bg-gradient-to-br from-zinc-800/10 to-transparent rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
              <div className="relative bg-white border border-[#8E9295]/10 rounded-[32px] p-10 shadow-sm group-hover:shadow-2xl transition-all duration-500 h-full overflow-hidden">
                {/* Decorative corner image */}
                <div className="absolute top-0 right-0 w-40 h-40 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500">
                  <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover rounded-bl-[60px]" alt="" />
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center mb-8 shadow-lg shadow-zinc-800/30 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 mb-4">Our Mission</h3>
                <p className="text-zinc-600 text-lg leading-relaxed font-medium">
                  Facilitate secure and transparent real estate investments between global buyers and Saudi developers.
                </p>
                {/* Bottom accent bar */}
                <div className="mt-8 h-1 w-16 bg-gradient-to-r from-zinc-800 to-transparent rounded-full group-hover:w-32 transition-all duration-500"></div>
              </div>
            </div>
          </RevealDiv>
        </div>

        {/* Mission detail items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Compass, title: 'Smart Matchmaking', desc: 'Use AI and innovative technology to provide smart matchmaking between investors and high-value properties.', color: 'from-[#00698C] to-[#004d66]' },
            { icon: TrendingUp, title: 'Data-Driven Insights', desc: 'Simplify the investment process with property analytics, market trends, and digital tools.', color: 'from-emerald-500 to-emerald-700' },
            { icon: Target, title: 'Long-Term Partnerships', desc: 'Build partnerships with real estate companies, investors, and developers worldwide.', color: 'from-violet-500 to-violet-700' },
            { icon: Eye, title: 'Maximize Returns', desc: 'Maximize returns and minimize risk through innovation, technology, and expert guidance.', color: 'from-amber-500 to-amber-700' },
          ].map((item, idx) => (
            <RevealDiv key={idx} delay={100 + idx * 120}>
              <div className="bg-white rounded-2xl p-6 border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-full">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-zinc-900 mb-2">{item.title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            </RevealDiv>
          ))}
        </div>
      </div>
    </div>
  );
}
