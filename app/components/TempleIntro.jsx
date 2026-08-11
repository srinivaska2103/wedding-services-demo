'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TempleDoors from './TempleDoors';
import { Sparkles, Heart } from 'lucide-react';

export default function TempleIntro({ onEnter }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUnlatching, setIsUnlatching] = useState(false);

  const handleEnterClick = () => {
    setIsUnlatching(true);

    // Sequence timing for cinematic door opening
    setTimeout(() => {
      setIsOpen(true);
    }, 400);

    setTimeout(() => {
      onEnter();
    }, 2800);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 1.2, ease: 'easeInOut' } }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0F19] overflow-hidden select-none"
      >
        {/* Ambient Glow Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#5A2638] via-[#2A0F19] to-[#14060C]" />

        {/* Floating Light Particles */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#D4AF6A_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* 3D Carved Temple Doors */}
        <TempleDoors isOpen={isOpen} isUnlatching={isUnlatching} />

        {/* Traditional Brass Diyas (Oil Lamps) on Sides */}
        <div className="absolute bottom-6 left-6 sm:bottom-12 sm:left-16 z-40 flex flex-col items-center pointer-events-none">
          <div className="w-4 h-6 sm:w-6 sm:h-9 bg-gradient-to-t from-amber-500 via-yellow-300 to-white rounded-full animate-flame shadow-[0_0_20px_#F5E0B3]" />
          <div className="w-10 h-6 sm:w-16 sm:h-10 bg-gradient-to-b from-[#D4AF6A] to-[#8C5E28] rounded-b-full border-t-2 border-[#FFE8EF] shadow-md mt-1" />
          <div className="w-2 h-10 sm:w-4 sm:h-16 bg-[#8C5E28]" />
          <div className="w-12 h-3 sm:w-20 sm:h-4 bg-[#5A2638] rounded-full border border-[#D4AF6A]" />
        </div>

        <div className="absolute bottom-6 right-6 sm:bottom-12 sm:right-16 z-40 flex flex-col items-center pointer-events-none">
          <div className="w-4 h-6 sm:w-6 sm:h-9 bg-gradient-to-t from-amber-500 via-yellow-300 to-white rounded-full animate-flame shadow-[0_0_20px_#F5E0B3]" />
          <div className="w-10 h-6 sm:w-16 sm:h-10 bg-gradient-to-b from-[#D4AF6A] to-[#8C5E28] rounded-b-full border-t-2 border-[#FFE8EF] shadow-md mt-1" />
          <div className="w-2 h-10 sm:w-4 sm:h-16 bg-[#8C5E28]" />
          <div className="w-12 h-3 sm:w-20 sm:h-4 bg-[#5A2638] rounded-full border border-[#D4AF6A]" />
        </div>

        {/* Center Content Overlay */}
        <motion.div
          animate={{
            opacity: isUnlatching ? 0 : 1,
            scale: isUnlatching ? 0.9 : 1,
          }}
          transition={{ duration: 0.6 }}
          className="relative z-40 text-center px-6 max-w-xl mx-auto flex flex-col items-center justify-center"
        >
          {/* Traditional Auspicious Symbol Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-4 flex items-center justify-center gap-3 text-[#D4AF6A]"
          >
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF6A]" />
            <Sparkles className="w-5 h-5 animate-pulse text-[#D4AF6A]" />
            <span className="text-xs sm:text-sm uppercase tracking-[0.3em] font-cinzel font-semibold">
              Shubh Vivah
            </span>
            <Sparkles className="w-5 h-5 animate-pulse text-[#D4AF6A]" />
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF6A]" />
          </motion.div>

          {/* Intro Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-xs sm:text-base font-cormorant italic tracking-widest text-[#E8A0B8] uppercase mb-4"
          >
            With the blessings of our families
          </motion.p>

          {/* Couple Names */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="my-3 text-center"
          >
            <h1 className="font-cinzel text-3xl sm:text-5xl md:text-6xl tracking-wider text-[#FFE8EF] drop-shadow-md">
              ANANYA
            </h1>
            <div className="my-2 flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 bg-[#D4AF6A]/50" />
              <Heart className="w-5 h-5 text-[#D85C83] fill-[#D85C83]" />
              <span className="h-[1px] w-8 bg-[#D4AF6A]/50" />
            </div>
            <h1 className="font-cinzel text-3xl sm:text-5xl md:text-6xl tracking-wider text-[#FFE8EF] drop-shadow-md">
              VIKRAM
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-xs sm:text-sm font-sans tracking-wide text-[#FFE8EF]/80 my-5 max-w-md leading-relaxed"
          >
            We invite you to celebrate our beautiful beginning into eternal togetherness.
          </motion.p>

          {/* Primary CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleEnterClick}
            disabled={isUnlatching}
            className="group relative px-8 py-3.5 sm:px-10 sm:py-4 rounded-full bg-[#D85C83] text-white font-cinzel font-bold text-xs sm:text-sm tracking-widest uppercase border-2 border-[#B76E79] shadow-xl hover:shadow-[0_0_25px_rgba(216,92,131,0.6)] transition-all duration-300 flex items-center gap-3"
          >
            <span>Enter Invitation</span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">➔</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
