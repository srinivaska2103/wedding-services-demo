'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 overflow-hidden min-h-screen flex flex-col justify-center items-center bg-[#2A0F19]">
      {/* Background Imagery with Translucent Gradient */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/wedding_gate_bg.jpg"
          alt="Luxury Wedding Venue"
          fill
          priority
          className="object-cover opacity-40 scale-105 filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFF4F7] via-[#2A0F19]/70 to-[#14060C]/90" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 text-[#D4AF6A] mb-4 px-4 py-1.5 rounded-full bg-[#5A2638]/80 border border-[#D4AF6A]/50 backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4" />
          <span className="font-cinzel text-xs uppercase tracking-[0.25em] font-semibold text-[#F5E0B3]">
            ✦ Premium Wedding Services ✦
          </span>
          <Sparkles className="w-4 h-4" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-cinzel text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider text-[#FFE8EF] drop-shadow-md leading-tight mb-4"
        >
          YOUR DREAM WEDDING,<br />
          <span className="text-gradient gold-text-gradient">BEAUTIFULLY CRAFTED.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-cormorant italic text-lg sm:text-2xl text-[#E8A0B8] max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Creating unforgettable celebrations filled with love, elegance and lifetime memories.
        </motion.p>

        {/* Hero Feature Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-10 text-xs sm:text-sm font-sans font-medium text-[#FFE8EF]/90"
        >
          <span className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-full border border-white/10">
            💐 Mandap &amp; Stage Decor
          </span>
          <span className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-full border border-white/10">
            🎥 Cinematic 4K Films
          </span>
          <span className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-full border border-white/10">
            🍌 Banana Leaf Feasts
          </span>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 rounded-full bg-[#D85C83] text-white font-cinzel font-bold text-xs sm:text-sm tracking-widest uppercase border border-[#B76E79] shadow-2xl hover:bg-[#5A2638] hover:border-[#D4AF6A] transition-all duration-300 flex items-center gap-2 group"
          >
            <span>Enquiry Now</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => scrollToSection('services')}
            className="px-8 py-4 rounded-full bg-[#FFE8EF] text-[#5A2638] font-cinzel font-bold text-xs sm:text-sm tracking-widest uppercase border border-[#D4AF6A] shadow-md hover:bg-[#D4AF6A] hover:text-[#5A2638] transition-all duration-300"
          >
            Explore Our Services
          </button>
        </motion.div>

      </div>
    </section>
  );
}
