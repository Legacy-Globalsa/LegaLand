import React from 'react';
import { Globe, Brain, ShieldCheck, BarChart3, Handshake, Zap } from 'lucide-react';

export default function WhyChoose() {
  const reasons = [
    {
      icon: Globe,
      title: 'Global Real Estate Network',
      description: 'Access trusted partners across Saudi Arabia, the Philippines, and 150+ international cities for diverse investment opportunities.',
      wide: true,
    },
    {
      icon: Brain,
      title: 'AI-Driven Matching',
      description: 'Our proprietary AI system matches investors with properties based on preferences, budget, ROI expectations, and real-time market analytics.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparent & Secure',
      description: 'Every transaction is backed by end-to-end support for legal documentation, compliance, and secure cross-border investment facilitation.',
    },
    {
      icon: BarChart3,
      title: 'Data-Backed Insights',
      description: 'Make smarter decisions with data-driven property analytics, market trend analysis, and high-potential investment area identification.',
    },
    {
      icon: Handshake,
      title: 'International Partnerships',
      description: 'We partner with real estate companies across Saudi Arabia, the Philippines, and global markets to ensure a wide portfolio of opportunities.',
    },
    {
      icon: Zap,
      title: 'Legacy Global Expertise',
      description: 'Powered by Legacy Global Commercial Services Co., combining decades of expertise with cutting-edge innovation and technology.',
      wide: true,
    },
  ];

  return (
    <div className="bg-zinc-900 py-28 relative overflow-hidden">
      {/* Noise texture overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.035] pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
        <filter id="whychoose-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#whychoose-noise)" />
      </svg>

      {/* Decorative blurs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#00698C]/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8E9295]/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header — left-aligned with accent line */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-[#00698C] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Why Choose <br className="hidden md:block" />LEGALAND?
            </h2>
          </div>
          <p className="text-zinc-400 max-w-md text-lg font-medium lg:text-right lg:pb-1">
            Invest Smarter. Invest Global. Real estate investment is no longer limited by borders.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/[0.08] hover:border-[#00698C]/30 transition-all duration-300 group cursor-pointer ${
                reason.wide ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Top row: number + icon */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#00698C]/10 flex items-center justify-center group-hover:bg-[#00698C]/20 transition-colors">
                  <reason.icon className="w-6 h-6 text-[#00698C]" />
                </div>
                <span className="text-white/10 text-5xl font-bold leading-none select-none group-hover:text-white/15 transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Accent bar */}
              <div className="w-8 h-[3px] rounded-full bg-[#00698C]/40 mb-5 group-hover:w-12 group-hover:bg-[#00698C] transition-all duration-300"></div>

              <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-zinc-400 leading-relaxed font-medium">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
