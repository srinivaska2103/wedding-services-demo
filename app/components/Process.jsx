'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, Layers, ClipboardCheck, PartyPopper, CheckCircle2, ArrowRight, Clock } from 'lucide-react';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Tell Us Your Vision',
      tagline: 'Initial Consultation & Concept Design',
      desc: 'We start with an intimate coffee consultation to understand your dream theme, guest count, family traditions, and budget parameters.',
      icon: MessageCircle,
      timeline: 'Week 1',
      deliverables: [
        'Bespoke Wedding Theme Moodboard',
        'Initial Budget & Vendor Allocation',
        'Venue Shortlist & Site Inspection',
        'Muhurtham Schedule Alignment',
      ],
    },
    {
      num: '02',
      title: 'Choose Your Services',
      tagline: 'Package Customization & Vendor Selection',
      desc: 'Select from our curated wedding packages or customize a bespoke portfolio of mandap decor, master catering, and 4K photography.',
      icon: Layers,
      timeline: 'Weeks 2 - 4',
      deliverables: [
        'Fresh Floral Mandap 3D Blueprint',
        'Banana Leaf Feast Menu Tasting',
        'Celebrity Photographer & Artist Contracts',
        'Sangeet DJ & Entertainment Lineup',
      ],
    },
    {
      num: '03',
      title: 'We Plan Every Detail',
      tagline: 'Logistics, Production & Hospitality Desk',
      desc: 'Our team handles vendor contracts, design blueprints, muhurtham timelines, guest hotel room blocks, and airport welcome desks.',
      icon: ClipboardCheck,
      timeline: 'Weeks 5 - 8',
      deliverables: [
        'Hour-by-Hour Muhurtham Timeline Script',
        'Guest Transport & Hotel Hospitality Desk',
        'Fresh Flower Import & Fabric Prep',
        'Final Rehearsal & Family Briefing',
      ],
    },
    {
      num: '04',
      title: 'Celebrate Your Big Day',
      tagline: 'Flawless Execution & On-Site Directors',
      desc: 'Relax and immerse yourself in joy as our senior event directors and on-site team ensure a divine, stress-free wedding celebration.',
      icon: PartyPopper,
      timeline: 'Wedding Days',
      deliverables: [
        'Dedicated On-Site Senior Event Directors',
        '24/7 Family Liaison & Bride Assistant',
        '4K Live Stream & Aerial Drone Coverage',
        'Seamless Wrap-up & Gift Management',
      ],
    },
  ];

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="process" className="py-20 px-4 bg-[#FFF4F7] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-2"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-cinzel text-xs uppercase tracking-[0.2em] font-bold">
              Seamless Journey
            </span>
            <Sparkles className="w-4 h-4" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-cinzel text-3xl sm:text-5xl font-bold text-[#5A2638]"
          >
            How We Plan Your Wedding
          </motion.h2>
          <p className="font-cormorant italic text-base sm:text-xl text-[#B76E79] mt-2 max-w-2xl mx-auto">
            Click on any step below to explore our step-by-step planning journey
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* 4-Step Interactive Timeline Grid */}
        <div className="relative mb-12">
          {/* Rose-Gold Connecting Line (POSITIONED CLEANLY BEHIND THE TOP CIRCLES, NOT THROUGH TEXT CARDS) */}
          <div className="hidden lg:block absolute top-10 left-20 right-20 h-[3px] bg-gradient-to-r from-[#E8A0B8] via-[#D85C83] to-[#D4AF6A] z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((st, idx) => {
              const IconComp = st.icon;
              const isSelected = activeStep === idx;

              return (
                <motion.div
                  key={st.num}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  onClick={() => setActiveStep(idx)}
                  className="cursor-pointer flex flex-col items-center text-center group"
                >
                  {/* Step Icon Badge */}
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 border-4 transition-all duration-300 relative shadow-xl ${
                      isSelected
                        ? 'bg-[#D85C83] text-white border-[#D4AF6A] scale-110 shadow-[0_0_25px_rgba(216,92,131,0.5)]'
                        : 'bg-[#5A2638] text-[#D4AF6A] border-[#FFF4F7] group-hover:bg-[#D85C83] group-hover:text-white'
                    }`}
                  >
                    <IconComp className="w-8 h-8" />
                    <span
                      className={`absolute -top-1.5 -right-1.5 w-7 h-7 rounded-full font-cinzel text-xs font-bold flex items-center justify-center border-2 border-white transition-colors ${
                        isSelected ? 'bg-[#D4AF6A] text-[#5A2638]' : 'bg-[#D4AF6A] text-[#5A2638]'
                      }`}
                    >
                      {st.num}
                    </span>
                  </div>

                  {/* Step Card Box */}
                  <div
                    className={`p-6 rounded-3xl border-2 transition-all duration-300 w-full h-full flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white border-[#D85C83] shadow-2xl scale-[1.02]'
                        : 'bg-[#FFE8EF]/60 border-[#D4AF6A]/30 hover:border-[#D85C83] hover:bg-white/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-wider text-[#D85C83] mb-2">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{st.timeline}</span>
                      </div>

                      <h3 className="font-cinzel text-lg font-bold text-[#5A2638] mb-2">
                        {st.title}
                      </h3>

                      <p className="font-sans text-xs text-[#5A2638]/80 leading-relaxed">
                        {st.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#B76E79]/20 text-[11px] font-sans font-bold text-[#5A2638] uppercase tracking-wider flex items-center justify-center gap-1 text-[#D85C83]">
                      <span>{isSelected ? 'Active Step' : 'Click To Expand'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* EXPANDED INTERACTIVE STEP DETAILS PANEL */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="p-8 sm:p-10 rounded-3xl bg-[#5A2638] text-white border-2 border-[#D4AF6A] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Sparkles className="w-48 h-48 text-[#D4AF6A]" />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-3">
                <span className="px-3 py-1 rounded-full bg-[#D85C83] text-white font-cinzel text-xs font-bold uppercase tracking-wider inline-block">
                  Step {steps[activeStep].num} • {steps[activeStep].timeline}
                </span>

                <h3 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#FFE8EF]">
                  {steps[activeStep].title}
                </h3>

                <p className="font-cormorant italic text-lg sm:text-xl text-[#F5E0B3]">
                  "{steps[activeStep].tagline}"
                </p>

                <p className="font-sans text-xs sm:text-sm text-[#FFE8EF]/80 leading-relaxed pt-2">
                  {steps[activeStep].desc}
                </p>
              </div>

              <div className="lg:col-span-5 bg-white/10 p-6 rounded-2xl border border-[#D4AF6A]/40 space-y-3">
                <h4 className="font-cinzel text-xs font-bold uppercase tracking-widest text-[#D4AF6A] border-b border-[#D4AF6A]/30 pb-2">
                  Key Deliverables Included:
                </h4>

                <ul className="space-y-2.5 font-sans text-xs">
                  {steps[activeStep].deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[#FFE8EF]">
                      <CheckCircle2 className="w-4 h-4 text-[#D85C83] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContact}
                  className="w-full mt-4 py-3 rounded-xl bg-[#D85C83] text-white font-cinzel font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF6A] hover:text-[#5A2638] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Start Step {steps[activeStep].num} Today</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
