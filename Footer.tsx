import React from 'react';
import { ArrowUp, Instagram, Facebook, Linkedin, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'House Plans', href: '#house-plans' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#070709] border-t border-white/10 text-[#d0d0d8] relative pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Branding and Description */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-center">
          
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm border border-[#c5a880]/40 bg-[#121218] flex items-center justify-center text-[#c5a880]">
                <span className="font-brand font-bold text-base tracking-wider text-white">α</span>
              </div>
              <h2 className="font-brand text-xl sm:text-2xl font-bold tracking-[0.16em] text-white">
                ALPHA INTERIOR DESIGNING
              </h2>
            </div>
            <p className="font-serif text-lg text-[#eedbb2] italic">
              “Designing Spaces. Creating Experiences.”
            </p>
            <p className="text-xs text-[#8e8e98] max-w-md font-light leading-relaxed">
              Thoughtful interior design, modern home planning, front elevation design and architectural concepts crafted to turn houses into beautiful, functional spaces.
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col md:items-end justify-between gap-6">
            {/* Quick Links Row */}
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  id={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-xs uppercase tracking-[0.16em] text-[#b0b0b8] hover:text-[#c5a880] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              id="footer-back-to-top-btn"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8e8e98] hover:text-white transition-colors cursor-pointer group"
            >
              <span>Back to Top</span>
              <div className="w-7 h-7 rounded-sm bg-[#14141c] border border-white/10 flex items-center justify-center group-hover:border-[#c5a880] group-hover:text-[#c5a880] transition-colors">
                <ArrowUp className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>

        </div>

        {/* Bottom Copyright and Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#70707a]">
          <p id="footer-copyright-text">
            © 2026 Alpha Interior Designing. All Rights Reserved.
          </p>
          <p className="text-[11px] tracking-wider uppercase text-[#80808a]">
            Residential Architecture • Interior Concepts • Naksha Planning
          </p>
        </div>

      </div>
    </footer>
  );
};
