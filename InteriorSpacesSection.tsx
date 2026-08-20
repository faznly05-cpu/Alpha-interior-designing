import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, SunMedium, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { INTERIOR_SPACES } from '../data/portfolioData';
import { InteriorSpace } from '../types';

interface InteriorSpacesSectionProps {
  onConsultSpace: (spaceName: string) => void;
}

export const InteriorSpacesSection: React.FC<InteriorSpacesSectionProps> = ({ onConsultSpace }) => {
  const [activeSpaceId, setActiveSpaceId] = useState<string>(INTERIOR_SPACES[0].id);

  const activeSpace = INTERIOR_SPACES.find((s) => s.id === activeSpaceId) || INTERIOR_SPACES[0];

  return (
    <section id="interiors" className="py-24 sm:py-32 bg-[#0d0d12] text-[#f4f4f0] relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#c5a880]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-[#c5a880]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
                CURATED RESIDENTIAL ZONES
              </span>
            </div>
            <h2
              id="interiors-section-title"
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight"
            >
              INTERIOR DESIGN SPACES
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#9a9aa5] max-w-md md:text-right font-light">
            Every room has a distinct rhythm. We craft custom joinery, ambient lighting scenes, and tactile materials that elevate your daily life.
          </p>
        </div>

        {/* Space Tab Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {INTERIOR_SPACES.map((space: InteriorSpace) => {
            const isActive = space.id === activeSpaceId;
            return (
              <button
                key={space.id}
                id={`interior-tab-${space.id}`}
                onClick={() => setActiveSpaceId(space.id)}
                className={`py-3.5 px-4 rounded-sm text-left transition-all border cursor-pointer ${
                  isActive
                    ? 'bg-[#181822] border-[#c5a880] shadow-lg shadow-[#c5a880]/10'
                    : 'bg-[#111116] border-white/5 hover:border-white/20 text-[#a0a0aa]'
                }`}
              >
                <span className={`text-[10px] uppercase tracking-[0.2em] font-semibold block ${isActive ? 'text-[#c5a880]' : 'text-[#80808a]'}`}>
                  Zone 0{INTERIOR_SPACES.indexOf(space) + 1}
                </span>
                <span className={`text-base sm:text-lg font-serif font-normal block mt-1 ${isActive ? 'text-white' : 'text-[#c8c8cf]'}`}>
                  {space.spaceName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Space Showcase Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpace.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-sm bg-[#121218] border border-white/10 p-6 sm:p-8 md:p-10 shadow-2xl"
          >
            {/* Left: Large Architectural Interior Image */}
            <div className="lg:col-span-7 relative group rounded-sm overflow-hidden border border-white/10 aspect-[16/10] sm:aspect-[16/11]">
              <img
                src={activeSpace.image}
                alt={activeSpace.spaceName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-[0.88] contrast-[1.04] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121218] via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3.5 rounded-sm bg-[#0d0d12]/85 backdrop-blur-md border border-white/10">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#c5a880] font-semibold">
                    {activeSpace.spaceName}
                  </span>
                  <p className="text-xs text-[#a0a0ab] font-light mt-0.5">
                    {activeSpace.subtitle}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-sm bg-[#1c1c28] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880]">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Right: Detailed Spatial & Material Breakdown */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div>
                <div className="inline-block px-2.5 py-1 rounded-sm bg-[#c5a880]/15 text-[#eedbb2] text-[10px] uppercase tracking-[0.2em] font-semibold mb-3">
                  Interior Focus
                </div>
                
                <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-2">
                  {activeSpace.spaceName}
                </h3>
                
                <p className="text-base text-[#eedbb2] font-serif italic mb-4">
                  {activeSpace.description}
                </p>

                {/* Lighting Design Note */}
                <div className="p-3.5 rounded-sm bg-[#181822] border border-white/5 mb-5 flex items-start gap-3">
                  <SunMedium className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Lighting Atmosphere</span>
                    <span className="text-xs text-[#d0d0d8] leading-relaxed block mt-0.5">
                      {activeSpace.lightingDesign}
                    </span>
                  </div>
                </div>

                {/* Material Palette Chips */}
                <div className="mb-5">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#8e8e98] block mb-2 font-medium">
                    Signature Material Palette
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeSpace.materialPalette.map((material, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-sm bg-[#1a1a24] border border-[#c5a880]/30 text-xs text-[#e0e0e8]"
                      >
                        {material}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features List */}
                <div className="space-y-2 pt-2">
                  {activeSpace.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#b8b8c2]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a880] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation CTA */}
              <div className="pt-6 border-t border-white/10">
                <button
                  id={`consult-interior-${activeSpace.id}`}
                  onClick={() => onConsultSpace(activeSpace.spaceName)}
                  className="w-full py-3.5 px-5 rounded-sm text-xs uppercase tracking-[0.16em] font-semibold bg-[#f0ede6] text-[#0d0d12] hover:bg-white active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <span>Design Your {activeSpace.spaceName}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
