import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedProjects } from './components/FeaturedProjects';
import { HousePlanningSection } from './components/HousePlanningSection';
import { InteriorSpacesSection } from './components/InteriorSpacesSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceForEnquiry, setSelectedServiceForEnquiry] = useState<string>('Complete Interior Designing');

  const scrollToContact = (serviceOrProjectName?: string) => {
    if (serviceOrProjectName) {
      setSelectedServiceForEnquiry(serviceOrProjectName);
    }
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const projectsElement = document.getElementById('projects');
    if (projectsElement) {
      projectsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b0e] text-[#f3f3ee] selection:bg-[#c5a880]/30 selection:text-white relative">
      {/* Top Navbar */}
      <Navbar onConsultationClick={() => scrollToContact('General Studio Consultation')} />

      {/* 1. Hero / Front Page with Uploaded Image */}
      <Hero
        onExploreClick={scrollToProjects}
        onConsultationClick={() => scrollToContact('Initial Project Consultation')}
      />

      {/* 2. About Alpha Interior Designing (WE DESIGN THE WAY YOU LIVE) */}
      <AboutSection />

      {/* 3. Our Services (4 Cards) */}
      <ServicesSection onSelectService={(service) => scrollToContact(service)} />

      {/* 4. Featured House Designs (4 Large Cards) */}
      <FeaturedProjects onConsultationRequest={(title) => scrollToContact(`Project Design: ${title}`)} />

      {/* 5. Smart House Planning / Naksha (2BHK, 3BHK, 4BHK, Duplex) */}
      <HousePlanningSection onDiscussPlan={(planType) => scrollToContact(`House Plan: ${planType}`)} />

      {/* 6. Interior Design Section (Living Room, Bedroom, Kitchen, Dining) */}
      <InteriorSpacesSection onConsultSpace={(space) => scrollToContact(`Interior Zone: ${space}`)} />

      {/* 7. Design Philosophy (DESIGN WITH PURPOSE - FORM, FUNCTION, FEEL) */}
      <PhilosophySection />

      {/* 8. Process Section (01 DISCOVER -> 05 DELIVER) */}
      <ProcessSection />

      {/* 9. Contact Section (LET'S DESIGN YOUR SPACE) */}
      <ContactSection preselectedService={selectedServiceForEnquiry} />

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
