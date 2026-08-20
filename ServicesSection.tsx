import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Compass, Building2, Eye, ArrowRight, Check, Sparkles } from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';
import { Service } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const serviceIcons = {
  Home: Home,
  Compass: Compass,
  Building2: Building2,
  Eye: Eye,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#09090c] text-[#f4f4f0] relative">
      {/* Structural Accent Lines */}
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[1px] bg-[#c5a880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              EXPERT DISCIPLINES
            </span>
            <span className="w-6 h-[1px] bg-[#c5a880]" />
          </div>
          <h2
            id="services-section-title"
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight"
          >
            OUR SERVICES
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#a5a5af] font-light max-w-xl mx-auto">
            Comprehensive architectural planning and interior design services tailored for discerning residential projects.
          </p>
        </div>

        {/* 4 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service: Service) => {
            const Icon = serviceIcons[service.iconName as keyof typeof serviceIcons] || Home;
            const isHovered = activeCard === service.id;

            return (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                onMouseEnter={() => setActiveCard(service.id)}
                onMouseLeave={() => setActiveCard(null)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-sm bg-[#111116] border border-white/10 hover:border-[#c5a880]/60 transition-all overflow-hidden flex flex-col justify-between shadow-xl hover:shadow-[#c5a880]/10"
              >
                {/* Top Image Preview with Subtle Zoom */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[0.75] group-hover:scale-110 group-hover:brightness-[0.9] transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/40 to-transparent" />
                  
                  {/* Badge & Number */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-sm text-[10px] uppercase tracking-[0.2em] font-semibold bg-[#0d0d12]/80 text-[#eedbb2] border border-white/10 backdrop-blur-md">
                      {service.number}
                    </span>
                    <div className="w-8 h-8 rounded-sm bg-[#0d0d12]/80 border border-[#c5a880]/40 flex items-center justify-center text-[#c5a880] backdrop-blur-md">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-white font-normal mb-1.5 group-hover:text-[#ecdcb0] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#c5a880] font-medium mb-3">
                      {service.tagline}
                    </p>
                    <p className="text-sm text-[#b0b0b8] font-light leading-relaxed mb-5">
                      {service.description}
                    </p>

                    {/* Deliverables Mini List */}
                    <div className="space-y-2 pt-3 border-t border-white/5 mb-6">
                      {service.deliverables.slice(0, 3).map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#8e8e98]">
                          <Check className="w-3.5 h-3.5 text-[#c5a880] mt-0.5 shrink-0" />
                          <span className="line-clamp-1">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA */}
                  <button
                    id={`service-inquire-btn-${service.id}`}
                    onClick={() => onSelectService(service.title)}
                    className="w-full py-2.5 px-3 rounded-sm border border-white/15 group-hover:border-[#c5a880] group-hover:bg-[#c5a880] text-white group-hover:text-[#0d0d12] text-xs uppercase tracking-[0.16em] font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Enquire Service</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Bottom subtle accent bar on hover */}
                <div className="h-[2px] w-full bg-transparent group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-[#c5a880] group-hover:to-transparent transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner Note */}
        <div className="mt-14 p-6 rounded-sm bg-[#121217] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-sm bg-[#1b1b22] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Need a customized turnkey architecture package?</p>
              <p className="text-xs text-[#8e8e98]">From ground floor planning to final turnkey interior styling and lighting.</p>
            </div>
          </div>
          <button
            onClick={() => onSelectService('Turnkey Architecture & Interior Package')}
            className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] bg-[#c5a880]/15 text-[#eedbb2] border border-[#c5a880]/40 hover:bg-[#c5a880] hover:text-[#0d0d12] transition-all rounded-sm shrink-0 cursor-pointer"
          >
            Request Custom Scope
          </button>
        </div>

      </div>
    </section>
  );
};
