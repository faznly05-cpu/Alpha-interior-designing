import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowRight, Sparkles, Building, Layers, Eye, Image as ImageIcon, Check } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

interface HeroProps {
  onExploreClick: () => void;
  onConsultationClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onConsultationClick }) => {
  const backgrounds = HERO_DATA.heroBackgrounds || [
    {
      id: 'luxury-interior',
      title: 'Luxury Villa Living',
      subtitle: 'Double-Height Living & Italian Marble',
      image: HERO_DATA.userHeroImage,
    },
  ];

  const [activeBgIndex, setActiveBgIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setActiveBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [autoRotate, backgrounds.length]);

  const currentBg = backgrounds[activeBgIndex] || backgrounds[0];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0a0a0d]"
    >
      {/* Background Image Container with Cinematic Dark Overlay & Crossfade */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentBg.id}
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={currentBg.image}
              alt={currentBg.title}
              id="hero-cinematic-bg-image"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-[0.68] contrast-[1.08] transition-transform duration-1000 ease-out"
            />

            {/* Layered Cinematic Overlays for Maximum Legibility & Mood */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-[#0b0b0e]/75 to-[#0b0b0e]/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0e] via-[#0b0b0e]/65 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(11,11,14,0.75)_100%)]" />
            <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Architectural Grid Lines */}
      <div className="absolute inset-0 pointer-events-none z-1 flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 opacity-15">
        <div className="w-[1px] h-full bg-white/10" />
        <div className="w-[1px] h-full bg-white/10 hidden md:block" />
        <div className="w-[1px] h-full bg-white/10 hidden lg:block" />
        <div className="w-[1px] h-full bg-white/10" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col items-center sm:items-start justify-center">
        
        {/* Studio Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-[#c5a880]/30 backdrop-blur-md mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#c5a880] animate-pulse" />
          <span className="text-[11px] font-medium tracking-[0.24em] text-[#eedbb2] uppercase">
            Architectural & Interior Studio
          </span>
        </motion.div>

        {/* Brand Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          id="hero-main-title"
          className="font-brand text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[0.14em] text-white leading-[1.08] mb-4 sm:mb-6 text-center sm:text-left"
        >
          ALPHA <br className="hidden sm:inline" />
          <span className="gold-gradient-text font-serif italic font-normal tracking-tight text-3xl sm:text-5xl md:text-6xl lg:text-7xl block sm:inline sm:ml-4">
            Interior Designing
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-5 sm:mb-7"
        >
          <p
            id="hero-tagline-quote"
            className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#ebdcb5] italic font-light tracking-wide text-center sm:text-left"
          >
            {HERO_DATA.tagline}
          </p>
        </motion.div>

        {/* Short Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          id="hero-description-text"
          className="text-sm sm:text-base md:text-lg text-[#c8c8cf] font-light max-w-2xl leading-relaxed mb-8 sm:mb-10 text-center sm:text-left"
        >
          {HERO_DATA.description}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Button 1: EXPLORE OUR DESIGNS */}
          <button
            id="hero-explore-designs-btn"
            onClick={onExploreClick}
            className="group w-full sm:w-auto px-8 py-4 rounded-sm text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] bg-[#f0ede6] text-[#0d0d11] hover:bg-white active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-[#ffffff]/10 cursor-pointer"
          >
            <span>EXPLORE OUR DESIGNS</span>
            <ArrowRight className="w-4 h-4 text-[#0d0d11] group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Button 2: GET A DESIGN CONSULTATION */}
          <button
            id="hero-consultation-btn"
            onClick={onConsultationClick}
            className="group w-full sm:w-auto px-8 py-4 rounded-sm text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] border border-[#c5a880]/70 text-[#ebdcb5] bg-white/[0.03] hover:bg-[#c5a880]/15 hover:border-[#c5a880] active:scale-[0.98] transition-all flex items-center justify-center gap-3 backdrop-blur-sm cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#c5a880]" />
            <span>GET A DESIGN CONSULTATION</span>
          </button>
        </motion.div>

        {/* Feature quick badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-12 sm:mt-16 pt-8 border-t border-white/10 w-full grid grid-cols-2 sm:grid-cols-4 gap-4 text-left"
        >
          <div className="flex items-center gap-3">
            <Building className="w-4 h-4 text-[#c5a880]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#8e8e99]">Discipline</p>
              <p className="text-xs font-medium text-white">House Architecture</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Layers className="w-4 h-4 text-[#c5a880]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#8e8e99]">Planning</p>
              <p className="text-xs font-medium text-white">Smart Naksha Layouts</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-[#c5a880]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#8e8e99]">Interiors</p>
              <p className="text-xs font-medium text-white">Luxury Residential</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Eye className="w-4 h-4 text-[#c5a880]" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#8e8e99]">Rendering</p>
              <p className="text-xs font-medium text-white">Photorealistic 3D</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Background Theme Switcher Control (Bottom-Right) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="hidden md:flex flex-col items-end gap-2 absolute bottom-8 right-8 z-20"
      >
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#121218]/90 border border-white/10 backdrop-blur-md text-[10px] uppercase tracking-wider text-[#9e9ea8]">
          <ImageIcon className="w-3 h-3 text-[#c5a880]" />
          <span>Background Scene:</span>
          <span className="text-white font-medium">{currentBg.title}</span>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-sm bg-[#0e0e14]/90 border border-white/10 backdrop-blur-md">
          {backgrounds.map((bg, idx) => (
            <button
              key={bg.id}
              onClick={() => {
                setAutoRotate(false);
                setActiveBgIndex(idx);
              }}
              title={bg.title}
              className={`px-2.5 py-1 rounded-sm text-[10px] font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                activeBgIndex === idx
                  ? 'bg-[#c5a880] text-[#0d0d12] font-bold shadow-sm'
                  : 'text-[#888894] hover:text-white hover:bg-white/5'
              }`}
            >
              <span>0{idx + 1}</span>
              {activeBgIndex === idx && <Check className="w-2.5 h-2.5" />}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#a3a3af] hover:text-[#c5a880] transition-colors group cursor-pointer"
        aria-label="Scroll down to About section"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#c5a880]" />
        </motion.div>
      </motion.a>
    </section>
  );
};
