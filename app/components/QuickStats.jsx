'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CalendarCheck, Users, Heart, Sparkles, X, CheckCircle2, ArrowRight } from 'lucide-react';

// WORKABLE ANIMATED NUMBER COUNTER
function AnimatedCounter({ targetNumber, suffix = '' }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2 seconds animation
    const steps = 50;
    const increment = targetNumber / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNumber) {
        setCount(targetNumber);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [targetNumber]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function QuickStats() {
  const [selectedStat, setSelectedStat] = useState(null);

  const stats = [
    {
      id: 'weddings',
      numeric: 150,
      suffix: '+',
      value: '150+',
      label: 'WEDDINGS CRAFTED',
      subtitle: 'Luxury Celebrations Across South India',
      icon: Award,
      details: 'From opulent palace receptions in Madurai and royal resort weddings in Bangalore to intimate temple ceremonies in Thanjavur, our team has executed over 150+ grand weddings with 100% perfection.',
      highlights: [
        'Over 85+ Traditional Temple Mandap Setups',
        '40+ Coastal Beach & Resort Weddings',
        '25+ Grand Heritage Palace Receptions',
        'Zero Delay On Muhurtham Timelines',
      ],
    },
    {
      id: 'experience',
      numeric: 8,
      suffix: '+',
      value: '8+',
      label: 'YEARS EXPERIENCE',
      subtitle: 'Award-Winning Wedding Artistry',
      icon: CalendarCheck,
      details: 'Founded in 2018, VIVAH has pioneered modern South Indian wedding design, combining sacred Vedic rituals with contemporary luxury production and 4K cinematography.',
      highlights: [
        '8 Years of Industry Leadership in Tamil Nadu & South India',
        'Voted #1 Luxury Wedding Planner in 2024 & 2025',
        'Exclusive Direct Partnerships with Top Caterers & Florists',
        'Seamless Muhurtham & Ritual Coordination',
      ],
    },
    {
      id: 'experts',
      numeric: 50,
      suffix: '+',
      value: '50+',
      label: 'WEDDING EXPERTS',
      subtitle: 'In-House Masters & On-Site Directors',
      icon: Users,
      details: 'Our team comprises 50+ dedicated specialists including master floral artists, senior event directors, celebrity bridal hair & makeup stylists, 4K film crews, and hospitality coordinators.',
      highlights: [
        'Dedicated Senior Event Director per Wedding',
        'Professional 4K Cinematography & Drone Pilots',
        'Master Floral Architects & Mandap Designers',
        '24/7 Family Liaison & Bride Assistants',
      ],
    },
    {
      id: 'satisfaction',
      numeric: 98,
      suffix: '%',
      value: '98%',
      label: 'HAPPY COUPLES',
      subtitle: '5-Star Family Satisfaction Rating',
      icon: Heart,
      details: 'We take pride in our 98% family satisfaction rate. Every couple and family receives personalized attention, transparent pricing contracts, and flawless execution on their most sacred day.',
      highlights: [
        'Over 300+ Verified 5-Star Family Reviews',
        '100% Transparent Pricing with Zero Hidden Fees',
        'Dedicated Post-Wedding Photo Album Delivery',
        'High Family Referral & Repeat Event Bookings',
      ],
    },
  ];

  const scrollToContact = () => {
    setSelectedStat(null);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative z-20 max-w-6xl mx-auto px-4 -mt-10 mb-12">
      
      {/* FLOATING INTERACTIVE STATS BAR */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="p-4 sm:p-6 rounded-3xl bg-[#5A2638] text-white border-2 border-[#D4AF6A] shadow-2xl relative overflow-hidden"
      >
        {/* Subtle Glow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF6A]/10 to-transparent pointer-events-none" />

        {/* 4 STAT CARDS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {stats.map((st) => {
            const IconComp = st.icon;
            const isSelected = selectedStat?.id === st.id;

            return (
              <motion.div
                key={st.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedStat(st)}
                className={`cursor-pointer p-4 sm:p-6 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center text-center group ${
                  isSelected
                    ? 'bg-[#D85C83] border-[#D4AF6A] shadow-[0_0_25px_rgba(216,92,131,0.6)]'
                    : 'bg-[#2A0F19]/60 border-[#D4AF6A]/30 hover:border-[#D4AF6A] hover:bg-[#2A0F19]'
                }`}
              >
                {/* Icon */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center text-[#D4AF6A] mb-2 group-hover:scale-110 group-hover:text-white transition-all border border-[#D4AF6A]/40">
                  <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                {/* WORKABLE ANIMATED COUNTER NUMBER */}
                <span className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#D4AF6A] group-hover:text-white transition-colors block mb-1">
                  <AnimatedCounter targetNumber={st.numeric} suffix={st.suffix} />
                </span>

                {/* Label */}
                <span className="font-sans text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FFE8EF]/90">
                  {st.label}
                </span>

                {/* Interactive Hint */}
                <span className="font-sans text-[9px] uppercase tracking-wider text-[#D4AF6A] mt-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <span>Click to Explore</span>
                  <Sparkles className="w-2.5 h-2.5" />
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* INTERACTIVE STAT DETAILS MODAL */}
      <AnimatePresence>
        {selectedStat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStat(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#FFF4F7] rounded-3xl p-6 sm:p-10 border-2 border-[#D4AF6A] shadow-2xl overflow-hidden text-[#5A2638]"
            >
              <button
                onClick={() => setSelectedStat(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#FFE8EF] text-[#5A2638] hover:bg-[#D85C83] hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex items-center gap-3 text-[#D85C83] mb-2">
                <selectedStat.icon className="w-8 h-8" />
                <span className="font-cinzel text-4xl font-extrabold text-[#5A2638]">
                  {selectedStat.value}
                </span>
              </div>

              <h3 className="font-cinzel text-2xl font-bold text-[#5A2638] mb-1">
                {selectedStat.label}
              </h3>
              <p className="font-cormorant italic text-lg text-[#B76E79] font-semibold mb-4">
                "{selectedStat.subtitle}"
              </p>

              <p className="font-sans text-xs sm:text-sm text-[#5A2638]/90 leading-relaxed mb-6">
                {selectedStat.details}
              </p>

              <div className="pt-4 border-t border-[#B76E79]/20 mb-6">
                <h4 className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-3">
                  Key Achievements &amp; Standards:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans text-xs">
                  {selectedStat.highlights.map((hl) => (
                    <div key={hl} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FFE8EF] border border-[#D4AF6A]/30">
                      <CheckCircle2 className="w-4 h-4 text-[#D85C83] shrink-0" />
                      <span className="font-medium">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={scrollToContact}
                  className="flex-1 py-3.5 rounded-full bg-[#D85C83] text-white font-cinzel font-bold text-xs uppercase tracking-widest hover:bg-[#5A2638] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Plan With Our Experts</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setSelectedStat(null)}
                  className="py-3.5 px-6 rounded-full bg-[#FFE8EF] text-[#5A2638] font-cinzel font-bold text-xs uppercase tracking-widest border border-[#D4AF6A] hover:bg-[#D4AF6A] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
