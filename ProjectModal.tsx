import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Bed, Bath, Layers, Sparkles, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onConsultationRequest: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onConsultationRequest,
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#101015] border border-[#c5a880]/30 rounded-sm shadow-2xl overflow-hidden flex flex-col z-10 text-[#f3f3ee]"
        >
          {/* Top Bar with Close Button */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#14141b]">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-sm bg-[#c5a880]/20 text-[#ecdcb0] text-xs font-semibold tracking-widest uppercase">
                {project.number}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#8e8e99]">
                {project.category}
              </span>
            </div>
            <button
              onClick={onClose}
              id="project-modal-close-btn"
              className="p-1.5 rounded-sm hover:bg-white/10 text-[#a0a0aa] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
            
            {/* Hero Image */}
            <div className="relative h-72 sm:h-96 w-full rounded-sm overflow-hidden border border-white/10">
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-[0.9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101015] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <div className="bg-[#101015]/90 backdrop-blur-md px-4 py-2 rounded-sm border border-white/10">
                  <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                    {project.title}
                  </h2>
                </div>
                <div className="flex items-center gap-2 bg-[#101015]/90 backdrop-blur-md px-3 py-1.5 rounded-sm border border-white/10 text-xs text-[#eedbb2]">
                  <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>{project.location}</span>
                </div>
              </div>
            </div>

            {/* Project Specs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-sm bg-[#16161f] border border-white/5">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Total Footprint</span>
                <span className="text-sm font-semibold text-[#f0f0ea]">{project.area}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Configuration</span>
                <span className="text-sm font-semibold text-[#f0f0ea]">{project.features.floors || 'Multi-Floor'}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Bedrooms / Baths</span>
                <span className="text-sm font-semibold text-[#f0f0ea]">
                  {project.features.bedrooms} BHK • {project.features.bathrooms} Baths
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Architectural Style</span>
                <span className="text-sm font-semibold text-[#c5a880]">{project.features.style || 'Contemporary'}</span>
              </div>
            </div>

            {/* Descriptions */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#c5a880] font-semibold">
                Design Intent & Space Narrative
              </h3>
              <p className="text-base text-[#d8d8e0] font-light leading-relaxed font-serif">
                {project.fullDescription}
              </p>
            </div>

            {/* Architectural Highlights */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#c5a880] font-semibold">
                Key Architectural Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-sm bg-[#14141c] border border-white/5 flex items-start gap-3 text-xs text-[#c0c0ca]"
                  >
                    <CheckCircle className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="px-6 py-4 bg-[#14141b] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#8e8e98] text-center sm:text-left">
              Interested in planning a similar home with Alpha Interior Designing?
            </p>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-1/2 sm:w-auto px-4 py-2 text-xs uppercase tracking-wider border border-white/10 hover:bg-white/5 rounded-sm text-[#b0b0b8] transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  onConsultationRequest(project.title);
                }}
                className="w-1/2 sm:w-auto px-5 py-2 text-xs uppercase tracking-wider font-semibold bg-[#c5a880] text-[#0d0d12] hover:bg-[#ebdcb5] transition-colors rounded-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Similar Design</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
