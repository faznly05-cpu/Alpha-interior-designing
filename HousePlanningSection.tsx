import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Maximize2, ShieldAlert, CheckCircle2, ArrowRight, Layers, Ruler } from 'lucide-react';
import { HOUSE_PLANS_DATA } from '../data/portfolioData';
import { HousePlan } from '../types';

interface HousePlanningSectionProps {
  onDiscussPlan: (planType: string) => void;
}

export const HousePlanningSection: React.FC<HousePlanningSectionProps> = ({ onDiscussPlan }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(HOUSE_PLANS_DATA[0].id);

  const currentPlan = HOUSE_PLANS_DATA.find((p) => p.id === selectedPlanId) || HOUSE_PLANS_DATA[0];

  return (
    <section id="house-plans" className="py-24 sm:py-32 bg-[#0a0a0d] text-[#f4f4f0] relative">
      {/* Background Subtle Blueprint Grid */}
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#c5a880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              NAKSHA & SPATIAL BLUEPRINTS
            </span>
          </div>
          <h2
            id="house-planning-title"
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight mb-6"
          >
            SMART HOUSE PLANNING
          </h2>
          <p
            id="house-planning-intro-text"
            className="text-base sm:text-lg text-[#c2c2cb] font-light leading-relaxed font-serif"
          >
            “A beautiful home begins with a thoughtful plan. Alpha Interior Designing focuses on creating practical layouts that make the best use of available space while maintaining comfort, natural light, movement and visual balance.”
          </p>
        </div>

        {/* Plan Category Selector Tabs */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-10 pb-4 border-b border-white/10">
          {HOUSE_PLANS_DATA.map((plan: HousePlan) => {
            const isActive = plan.id === selectedPlanId;
            return (
              <button
                key={plan.id}
                id={`plan-tab-${plan.id}`}
                onClick={() => setSelectedPlanId(plan.id)}
                className={`px-5 py-3 rounded-sm text-xs sm:text-sm uppercase tracking-[0.16em] font-medium transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#c5a880] text-[#0d0d11] font-semibold shadow-lg shadow-[#c5a880]/20'
                    : 'bg-[#14141a] text-[#a0a0ab] hover:text-white hover:bg-[#1a1a22] border border-white/5'
                }`}
              >
                <Ruler className="w-4 h-4" />
                <span>{plan.type}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Floor Plan Viewer Card */}
        <motion.div
          key={currentPlan.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-sm bg-[#111116] border border-white/10 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Architectural Schematic Layout Visualizer */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[#0d0d12] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between relative">
            
            {/* Top Info Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#c5a880] font-semibold block">
                  Schematic Floor Layout Concept
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mt-1">
                  {currentPlan.type} — {currentPlan.title}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Est. Built-up</span>
                <span className="text-xs sm:text-sm font-semibold text-[#eedbb2]">{currentPlan.builtUpArea}</span>
              </div>
            </div>

            {/* Architectural Vector-Styled Blueprint Card */}
            <div className="relative aspect-[4/3] rounded-sm bg-[#161622] border border-[#c5a880]/30 p-6 flex flex-col justify-between overflow-hidden group">
              {/* Floor Plan Image with Blueprint Styling */}
              <img
                src={currentPlan.planImage}
                alt={`${currentPlan.type} Floor Plan`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover filter brightness-40 contrast-125 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-[#0d0d12]/70 to-[#0d0d12]/50" />
              
              {/* Blueprint Grid Overlay */}
              <div className="absolute inset-0 pointer-events-none opacity-25" style={{
                backgroundImage: 'linear-gradient(to right, rgba(197, 168, 128, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(197, 168, 128, 0.2) 1px, transparent 1px)',
                backgroundSize: '24px 24px'
              }} />

              {/* Blueprint Watermark & Legend */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-sm bg-[#0d0d12]/90 border border-[#c5a880]/40 text-[10px] uppercase tracking-[0.2em] text-[#c5a880] font-mono">
                  ALPHA • NAKSHA LAB
                </span>
                <span className="text-[10px] uppercase tracking-wider text-white/60 bg-black/60 px-2 py-0.5 rounded">
                  Plot: {currentPlan.plotSize}
                </span>
              </div>

              {/* Room Distribution Pills */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2 my-auto pt-4">
                {currentPlan.rooms.map((room, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-sm bg-[#0d0d12]/85 backdrop-blur-md border border-white/10 flex items-center gap-2 text-xs text-[#e6e6ec]"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                    <span className="font-light">{room}</span>
                  </div>
                ))}
              </div>

              {/* Dimension Compass */}
              <div className="relative z-10 flex items-center justify-between text-[11px] text-[#8e8e98] pt-3 border-t border-white/10">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>Vastu & Circulation Optimized</span>
                </span>
                <span className="italic font-serif text-[#c5a880]">Concept Layout Only</span>
              </div>
            </div>

            {/* Disclaimer Mandate */}
            <div className="mt-4 p-3 rounded-sm bg-[#16161d] border border-white/5 flex items-start gap-2.5 text-[11px] text-[#8e8e99] leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
              <span>
                <strong>Architectural Note:</strong> These plans represent spatial and ergonomic design concepts. Alpha Interior Designing customizes every layout to specific municipal setbacks, soil structure, and site dimensions.
              </span>
            </div>
          </div>

          {/* Right Column: Key Details & Consultation Trigger */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="mb-4">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#c5a880] font-semibold block">
                  Layout Highlights
                </span>
                <h4 className="text-lg font-medium text-white mt-1">
                  {currentPlan.idealFor}
                </h4>
              </div>

              <p className="text-sm text-[#b2b2bc] font-light leading-relaxed mb-6">
                {currentPlan.description}
              </p>

              {/* Key Spatial Principles */}
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-wider text-[#8e8e98] font-semibold block">
                  Design & Environmental Features:
                </span>
                {currentPlan.keyAspects.map((aspect, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#d8d8e0]">
                    <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                    <span>{aspect}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Box */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="p-4 rounded-sm bg-[#171720] border border-[#c5a880]/20">
                <p className="text-xs text-[#eedbb2] font-medium mb-1">
                  Have a specific plot dimension or custom requirement?
                </p>
                <p className="text-[11px] text-[#8e8e98]">
                  We draft custom 2D floor plans, elevation concepts, and furniture zoning tailored to your land.
                </p>
              </div>

              <button
                id="discuss-house-plan-cta-btn"
                onClick={() => onDiscussPlan(currentPlan.type)}
                className="w-full py-3.5 px-6 rounded-sm text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold bg-[#c5a880] text-[#0d0d10] hover:bg-[#ecdcb0] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-lg shadow-[#c5a880]/15 cursor-pointer"
              >
                <span>DISCUSS YOUR HOUSE PLAN</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* 4 Cards Quick Grid for Mobile/Tablets overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {HOUSE_PLANS_DATA.map((plan: HousePlan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlanId(plan.id)}
              className={`p-4 rounded-sm border transition-all cursor-pointer ${
                plan.id === selectedPlanId
                  ? 'bg-[#15151e] border-[#c5a880] shadow-md'
                  : 'bg-[#0f0f14] border-white/5 hover:border-white/20'
              }`}
            >
              <span className="text-xs uppercase tracking-wider font-semibold text-[#eedbb2] block">
                {plan.type}
              </span>
              <p className="text-[11px] text-[#8e8e98] line-clamp-1 mt-1">{plan.title}</p>
              <p className="text-[10px] text-[#c5a880] font-mono mt-2">{plan.plotSize}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
