import React from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles, Layers } from 'lucide-react';
import { PHILOSOPHY_DATA, BACKGROUND_IMAGES } from '../data/portfolioData';

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 sm:py-32 bg-[#09090b] text-[#f4f4f0] relative overflow-hidden">
      {/* Background Architectural Image with Moody Vignette */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <img
          src={BACKGROUND_IMAGES.architectStudio}
          alt="Studio Atmosphere"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-[#09090b]/85 to-[#09090b]" />
      </div>

      {/* Background Subtle Radial Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#c5a880]/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Tag & Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[1px] bg-[#c5a880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              CORE STUDIO CREED
            </span>
            <span className="w-6 h-[1px] bg-[#c5a880]" />
          </div>
          <h2
            id="philosophy-title"
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight"
          >
            {PHILOSOPHY_DATA.sectionTitle}
          </h2>
        </div>

        {/* Central Quote Block */}
        <div className="max-w-4xl mx-auto text-center mb-20 p-8 sm:p-12 rounded-sm bg-[#111116] border border-[#c5a880]/25 shadow-2xl relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#09090b] border border-[#c5a880]/40 rounded-sm text-[10px] uppercase tracking-[0.24em] text-[#eedbb2]">
            Architectural Ethos
          </div>
          
          <blockquote
            id="philosophy-quote-text"
            className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#ebdcb5] italic font-light leading-relaxed mb-6"
          >
            {PHILOSOPHY_DATA.quote}
          </blockquote>
          
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-[#c5a880]/50" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#a0a0ab]">
              Alpha Interior Designing Studio
            </span>
            <span className="w-10 h-[1px] bg-[#c5a880]/50" />
          </div>
        </div>

        {/* 3 Principles Grid (FORM, FUNCTION, FEEL) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHILOSOPHY_DATA.principles.map((p, idx) => {
            const icons = [Layers, Compass, Sparkles];
            const Icon = icons[idx];

            return (
              <motion.div
                key={p.name}
                id={`philosophy-principle-${p.name.toLowerCase()}`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="p-8 rounded-sm bg-[#121218] border border-white/10 hover:border-[#c5a880]/50 transition-all flex flex-col justify-between shadow-xl"
              >
                <div>
                  {/* Top Identifier */}
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                    <div className="w-12 h-12 rounded-sm bg-[#1a1a24] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-3xl font-light text-white/20">
                      0{idx + 1}
                    </span>
                  </div>

                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#c5a880] font-semibold block mb-1">
                    {p.tagline}
                  </span>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3">
                    {p.name}
                  </h3>

                  <p className="text-sm text-[#eedbb2] font-serif italic mb-3">
                    {p.description}
                  </p>

                  <p className="text-xs text-[#90909a] leading-relaxed">
                    {p.detail}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-[#80808a]">
                  Principle 0{idx + 1} of Spatial Integrity
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
