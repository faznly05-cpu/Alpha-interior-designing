import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Compass, Eye, SlidersHorizontal, CheckCircle2, ChevronRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { ProcessStep } from '../types';

const stepIcons = [Search, Compass, Eye, SlidersHorizontal, CheckCircle2];

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#0c0c10] text-[#f4f4f0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#c5a880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              EXECUTION ROADMAP
            </span>
          </div>
          <h2
            id="process-section-title"
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight"
          >
            HOW WE WORK
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#a5a5af] font-light max-w-xl">
            A methodical 5-stage architectural workflow turning abstract dreams into precisely detailed, build-ready residences.
          </p>
        </div>

        {/* 5-Step Process Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {PROCESS_STEPS.map((step: ProcessStep, index: number) => {
            const Icon = stepIcons[index] || CheckCircle2;
            const isSelected = activeStepIndex === index;

            return (
              <motion.div
                key={step.step}
                id={`process-step-${step.step}`}
                onClick={() => setActiveStepIndex(index)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`p-6 rounded-sm border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#15151e] border-[#c5a880] shadow-xl shadow-[#c5a880]/10'
                    : 'bg-[#101015] border-white/10 hover:border-white/20'
                }`}
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/5">
                    <span className="font-serif text-2xl font-light text-[#c5a880]">
                      {step.step}
                    </span>
                    <div className={`w-8 h-8 rounded-sm flex items-center justify-center ${isSelected ? 'bg-[#c5a880] text-[#0d0d12]' : 'bg-[#181822] text-[#c5a880]'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-white font-normal mb-1.5">
                    {step.title}
                  </h3>

                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#c5a880] font-medium mb-3">
                    {step.subtitle}
                  </p>

                  <p className="text-xs text-[#b0b0b8] font-light leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                {/* Deliverables Preview */}
                <div className="pt-3 border-t border-white/5 space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-[#80808a] block">
                    {step.timeframe}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Stage Deep-Dive Banner */}
        <motion.div
          key={activeStepIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 p-6 sm:p-8 rounded-sm bg-[#121218] border border-[#c5a880]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a880] font-semibold block mb-1">
              Active Milestone Focus: Stage {PROCESS_STEPS[activeStepIndex].step} — {PROCESS_STEPS[activeStepIndex].title}
            </span>
            <h4 className="text-base sm:text-lg font-serif text-white mb-2">
              Deliverables & Quality Checks in this phase:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
              {PROCESS_STEPS[activeStepIndex].deliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-[#c0c0ca]">
                  <ChevronRight className="w-3.5 h-3.5 text-[#c5a880] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <a
              href="#contact"
              className="px-6 py-3 rounded-sm bg-[#c5a880] text-[#0d0d12] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#ecdcb0] transition-colors inline-block"
            >
              Start Project Discovery
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
