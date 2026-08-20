import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Maximize2, MapPin, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

interface FeaturedProjectsProps {
  onConsultationRequest: (projectTitle: string) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onConsultationRequest }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#0c0c10] text-[#f4f4f0] relative">
      {/* Background Ambience */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#c5a880]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-[#c5a880]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
                CURATED ARCHITECTURAL PORTFOLIO
              </span>
            </div>
            <h2
              id="featured-projects-title"
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight"
            >
              OUR FEATURED DESIGNS
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#9a9aa5] max-w-md md:text-right font-light">
            A selection of bespoke architectural residences, elevations, and luxury interior spaces envisioned by Alpha Interior Designing.
          </p>
        </div>

        {/* 4 Large Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {FEATURED_PROJECTS.map((project: Project, index: number) => {
            return (
              <motion.div
                key={project.id}
                id={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative rounded-sm bg-[#121217] border border-white/10 hover:border-[#c5a880]/50 transition-all overflow-hidden flex flex-col shadow-2xl"
              >
                {/* Large Image Container with Zoom Effect */}
                <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#181822]">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-[0.82] contrast-[1.05] group-hover:scale-108 group-hover:brightness-[0.95] transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-transparent to-black/30" />

                  {/* Top Metadata Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1 rounded-sm text-xs font-serif font-semibold tracking-widest bg-[#0d0d12]/90 text-[#ecdcb0] border border-white/10 backdrop-blur-md">
                      {project.number}
                    </span>
                    <span className="px-3 py-1 rounded-sm text-[10px] uppercase tracking-[0.16em] font-medium bg-[#0d0d12]/80 text-[#b5b5be] border border-white/10 backdrop-blur-md">
                      {project.area}
                    </span>
                  </div>

                  {/* Quick Expand Icon Overlay */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px] cursor-pointer"
                    aria-label={`View ${project.title} details`}
                  >
                    <div className="px-4 py-2 rounded-sm bg-[#0d0d12]/90 border border-[#c5a880]/60 text-xs uppercase tracking-[0.18em] text-[#ecdcb0] flex items-center gap-2 shadow-xl">
                      <Maximize2 className="w-3.5 h-3.5 text-[#c5a880]" />
                      <span>Inspect Project</span>
                    </div>
                  </button>
                </div>

                {/* Project Information */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#c5a880] mb-2 font-medium">
                      <span>{project.category}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3 group-hover:text-[#ecdcb0] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#b2b2bc] font-light leading-relaxed mb-6">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Bottom Action Bar */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="text-xs text-[#80808a] flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-[#c5a880]" />
                      <span>{project.location}</span>
                    </div>

                    <button
                      id={`view-project-btn-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-white group-hover:text-[#c5a880] transition-colors cursor-pointer"
                    >
                      <span>VIEW PROJECT</span>
                      <ArrowUpRight className="w-4 h-4 text-[#c5a880] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onConsultationRequest={onConsultationRequest}
      />
    </section>
  );
};
