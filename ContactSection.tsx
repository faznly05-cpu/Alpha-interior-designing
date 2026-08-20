import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    projectType: preselectedService || 'Complete Interior Designing',
    city: '',
    approxArea: '',
    budgetRange: 'Premium Custom',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [enquiryRef, setEnquiryRef] = useState('');

  // Synchronize when preselectedService changes from other components
  React.useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, projectType: preselectedService }));
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setEnquiryRef(`ALPHA-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 900);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      projectType: 'Complete Interior Designing',
      city: '',
      approxArea: '',
      budgetRange: 'Premium Custom',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#09090c] text-[#f4f4f0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#c5a880]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#c5a880] font-semibold">
              START A CONVERSATION
            </span>
          </div>
          <h2
            id="contact-section-title"
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-normal tracking-tight mb-4"
          >
            LET'S DESIGN YOUR SPACE
          </h2>
          <p
            id="contact-intro-quote"
            className="text-base sm:text-lg text-[#c8c8d0] font-light leading-relaxed font-serif"
          >
            “Have a home, room or building concept in mind? Let’s turn your idea into a thoughtful design.”
          </p>
        </div>

        {/* Form and Studio Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Form Window */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-sm bg-[#111116] border border-white/10 shadow-2xl relative">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#c5a880]/20 border border-[#c5a880] flex items-center justify-center text-[#c5a880] mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#c5a880] font-semibold block mb-2">
                        Enquiry Received • Reference {enquiryRef}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                        Thank You, {formData.name || 'Valued Client'}
                      </h3>
                      <p className="text-sm text-[#a8a8b2] max-w-md mx-auto mt-3 leading-relaxed">
                        Our principal design team at Alpha Interior Designing has received your project enquiry for <strong>{formData.projectType}</strong>. We will review your space details and contact you shortly.
                      </p>
                    </div>

                    <div className="p-4 rounded-sm bg-[#161620] border border-white/5 max-w-md mx-auto text-left text-xs text-[#90909c] space-y-1">
                      <p><strong>Direct Studio Desk:</strong> {CONTACT_INFO.phonePlaceholder}</p>
                      <p><strong>Studio Inquiries:</strong> {CONTACT_INFO.emailPlaceholder}</p>
                    </div>

                    <button
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-sm border border-white/15 hover:border-[#c5a880] text-xs uppercase tracking-[0.16em] text-[#d0d0d8] hover:text-white transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} id="project-enquiry-form" className="space-y-6">
                    <div className="pb-4 border-b border-white/10 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.18em] text-[#c5a880] font-semibold">
                        Design Consultation Form
                      </span>
                      <span className="text-[11px] text-[#80808a]">Confidential & Tailored</span>
                    </div>

                    {/* Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="client-name" className="block text-xs uppercase tracking-wider text-[#a0a0ab] mb-2 font-medium">
                          Your Name <span className="text-[#c5a880]">*</span>
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Arjun Sharma"
                          className="w-full px-4 py-3 rounded-sm bg-[#16161d] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="client-phone" className="block text-xs uppercase tracking-wider text-[#a0a0ab] mb-2 font-medium">
                          Phone Number <span className="text-[#c5a880]">*</span>
                        </label>
                        <input
                          id="client-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-4 py-3 rounded-sm bg-[#16161d] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] transition-all"
                        />
                      </div>
                    </div>

                    {/* Email & City */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="client-email" className="block text-xs uppercase tracking-wider text-[#a0a0ab] mb-2 font-medium">
                          Email Address <span className="text-[#c5a880]">*</span>
                        </label>
                        <input
                          id="client-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="yourname@domain.com"
                          className="w-full px-4 py-3 rounded-sm bg-[#16161d] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="client-project-type" className="block text-xs uppercase tracking-wider text-[#a0a0ab] mb-2 font-medium">
                          Project Type <span className="text-[#c5a880]">*</span>
                        </label>
                        <select
                          id="client-project-type"
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full px-4 py-3 rounded-sm bg-[#16161d] border border-white/10 text-white text-sm focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] transition-all cursor-pointer"
                        >
                          {CONTACT_INFO.consultationTypes.map((type) => (
                            <option key={type} value={type} className="bg-[#16161d] text-white">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message / Space details */}
                    <div>
                      <label htmlFor="client-message" className="block text-xs uppercase tracking-wider text-[#a0a0ab] mb-2 font-medium">
                        Message / Project Brief <span className="text-[#c5a880]">*</span>
                      </label>
                      <textarea
                        id="client-message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your plot size, carpet area, rooms required, or design vision..."
                        className="w-full px-4 py-3 rounded-sm bg-[#16161d] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      id="submit-enquiry-btn"
                      disabled={isSubmitting}
                      className="w-full py-4 px-8 rounded-sm text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold bg-[#c5a880] text-[#0d0d10] hover:bg-[#ecdcb0] active:scale-[0.99] transition-all flex items-center justify-center gap-3 shadow-xl shadow-[#c5a880]/20 cursor-pointer disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                          <span>SENDING ENQUIRY...</span>
                        </>
                      ) : (
                        <>
                          <span>SEND PROJECT ENQUIRY</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Studio Contact & Location Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="p-8 rounded-sm bg-[#111116] border border-white/10 shadow-xl space-y-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold block mb-1">
                  Studio Headquarters
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                  {CONTACT_INFO.companyName}
                </h3>
                <p className="text-xs text-[#eedbb2] italic mt-1 font-serif">
                  {CONTACT_INFO.tagline}
                </p>
              </div>

              {/* Direct Info List */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-[#181822] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Direct Phone</span>
                    <span className="text-sm sm:text-base font-medium text-white block mt-0.5">
                      {CONTACT_INFO.phonePlaceholder}
                    </span>
                    <span className="text-[11px] text-[#80808a]">Available Mon-Sat for new consultations</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-[#181822] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Email Enquiries</span>
                    <span className="text-sm sm:text-base font-medium text-white block mt-0.5">
                      {CONTACT_INFO.emailPlaceholder}
                    </span>
                    <span className="text-[11px] text-[#80808a]">Send floor plans, photos & drawings</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-[#181822] border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8e8e98] block">Studio Timings</span>
                    <span className="text-xs text-[#d0d0d8] block mt-0.5">
                      {CONTACT_INFO.timings}
                    </span>
                  </div>
                </div>
              </div>

              {/* Consultation Note */}
              <div className="p-4 rounded-sm bg-[#161622] border border-[#c5a880]/20 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <p className="text-xs text-[#b0b0b8] leading-relaxed">
                  We schedule dedicated initial discovery meetings over Google Meet or on-site to review your plot zoning, sunlight paths, and interior vision.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
