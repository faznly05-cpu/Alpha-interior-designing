import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Compass, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onConsultationClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onConsultationClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ['home', 'about', 'services', 'projects', 'house-plans', 'interiors', 'philosophy', 'process', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'House Plans', href: '#house-plans' },
    { label: 'Interiors', href: '#interiors' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0c0c10]/90 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl shadow-black/40'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Identity */}
          <a
            href="#home"
            id="brand-logo-link"
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-sm border border-[#c5a880]/40 bg-gradient-to-br from-[#181822] to-[#0d0d12] flex items-center justify-center text-[#c5a880] shadow-md group-hover:border-[#c5a880] transition-colors">
              <span className="font-brand font-bold text-lg tracking-wider text-white group-hover:text-[#ecdcb0] transition-colors">
                α
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-brand text-sm sm:text-base font-bold tracking-[0.18em] text-white group-hover:text-[#ecdcb0] transition-colors">
                ALPHA
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#c5a880] font-medium">
                Interior Designing
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`relative px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] font-medium transition-all duration-200 rounded-sm ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-[#b3b3b9] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#c5a880] via-[#eedbb2] to-[#c5a880]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Consultation CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              id="navbar-consultation-btn"
              onClick={onConsultationClick}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] bg-gradient-to-r from-[#c5a880] to-[#b08b58] text-[#0d0d10] hover:brightness-110 active:scale-[0.98] transition-all shadow-md shadow-[#c5a880]/20 cursor-pointer"
            >
              <span>Consult Studio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Hamburger Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-sm border border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.08] active:scale-95 transition-all"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#c5a880]" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-40 bg-[#0d0d12]/98 backdrop-blur-xl border-b border-white/10 px-6 py-8 shadow-2xl lg:hidden max-h-[calc(100vh-60px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              <div className="pb-3 border-b border-white/10">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#c5a880] font-semibold">
                  Portfolio Navigation
                </span>
              </div>
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  id={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleLinkClick(link.href)}
                  className="flex items-center justify-between py-2 text-left text-base uppercase tracking-[0.14em] text-[#e0e0dc] hover:text-[#c5a880] transition-colors border-b border-white/5"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-white/30" />
                </button>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <button
                  id="mobile-drawer-consult-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onConsultationClick();
                  }}
                  className="w-full py-3 px-4 rounded-sm text-center text-xs uppercase tracking-[0.16em] font-semibold bg-[#c5a880] text-[#0d0d10] hover:bg-[#d9be97] transition-colors flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Get A Design Consultation</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
