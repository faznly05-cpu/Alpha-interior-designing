import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, LayoutGrid, Palette, CheckCircle2 } from 'lucide-react';
import { ABOUT_DATA, BACKGROUND_IMAGES } from '../data/portfolioData';

const iconMap = {
  Sparkles: Sparkles,
  LayoutGrid: LayoutGrid,
  Palette: Palette,
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#0d0d12] text-[#f4f4f0] overflow-hidden">
      {/* Background Architectural Watermark and Glow */}
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-[#c5a880]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-0 w-80 h-80 bg-[#c5a880]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-[#c5a880]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
                {ABOUT_DATA.subtitle}
              </span>
            </div>
            <h2
              id="about-section-title"
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-tight"
            >
              {ABOUT_DATA.title}
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-6 text-right">
            <div className="border-r border-white/10 pr-6">
              <span className="font-serif text-3xl text-[#eedbb2] block font-light">100%</span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#8e8e98]">Custom Concepts</span>
            </div>
            <div>
              <span className="font-serif text-3xl text-[#eedbb2] block font-light">1:1</span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#8e8e98]">Design Guidance</span>
            </div>
          </div>
        </div>

        {/* Narrative Description & Studio Vision Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Main Statement */}
          <div className="lg:col-span-7">
            <p
              id="about-narrative-text"
              className="text-lg sm:text-xl md:text-2xl text-[#d4d4dc] font-light leading-relaxed mb-8 font-serif"
            >
              “{ABOUT_DATA.description.replace(/^“|”$/g, '')}”
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
              {ABOUT_DATA.stats.map((stat, i) => (
                <div key={i} className="p-3 rounded-sm bg-white/[0.02] border border-white/5">
                  <div className="font-serif text-2xl sm:text-3xl font-light text-[#c5a880]">
                    {stat.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#8e8e98] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural Statement Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-sm overflow-hidden border border-white/10 shadow-2xl group">
              <img
                src={BACKGROUND_IMAGES.modernVilla}
                alt="Alpha Interior Architecture & Modern Villa Design"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover filter brightness-[0.85] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-sm bg-[#0d0d12]/80 backdrop-blur-md border border-white/10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#c5a880] font-semibold mb-1">
                  Architecture + Interiors
                </p>
                <p className="text-xs text-[#a0a0ab] leading-snug">
                  Harmonizing structural exterior geometry with warm, intimate living interiors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_DATA.cards.map((card, idx) => {
            const Icon = iconMap[card.icon as keyof typeof iconMap] || Sparkles;
            return (
              <motion.div
                key={card.title}
                id={`about-card-${card.title.toLowerCase().replace(/\s+/g, '-')}`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="relative p-7 rounded-sm bg-[#121218]/90 border border-white/10 hover:border-[#c5a880]/50 transition-all shadow-lg hover:shadow-[#c5a880]/5 group flex flex-col justify-between"
              >
                {/* Number Accent */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-sm bg-[#1a1a24] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880] group-hover:bg-[#c5a880] group-hover:text-[#0d0d12] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-serif text-2xl text-white/20 font-light group-hover:text-[#c5a880]/40 transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#eedbb2] font-normal leading-relaxed mb-3">
                    {card.description}
                  </p>
                  <p className="text-xs text-[#8e8e98] leading-relaxed">
                    {card.detail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#c5a880]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Studio Standard</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
