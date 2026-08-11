'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function WeddingGateIntro({ onComplete }) {
  const [isEntering, setIsEntering] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [ambientHearts, setAmbientHearts] = useState([]);
  const [burstHearts, setBurstHearts] = useState([]);

  useEffect(() => {
    setMounted(true);

    // Generate static deterministic ambient hearts on client mount to prevent SSR hydration mismatch
    const amb = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 95,
      duration: Math.random() * 8 + 8,
      delay: i * 0.4,
    }));
    setAmbientHearts(amb);

    const burst = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      size: Math.random() * 26 + 14,
      x: (Math.random() - 0.5) * 85,
      y: (Math.random() - 0.5) * 85,
      color: i % 3 === 0 ? '#D85C83' : i % 3 === 1 ? '#E8A0B8' : '#D4AF6A',
      duration: Math.random() * 1.5 + 1.2,
      delay: Math.random() * 0.3,
    }));
    setBurstHearts(burst);
  }, []);

  const handleEnterClick = () => {
    if (isEntering) return;
    setIsEntering(true);

    setTimeout(() => {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('weddingIntroSeen', 'true');
      }
      setIsComplete(true);
      if (onComplete) onComplete();
    }, 2200);
  };

  const handleSkip = (e) => {
    e.stopPropagation();
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('weddingIntroSeen', 'true');
    }
    setIsComplete(true);
    if (onComplete) onComplete();
  };

  if (isComplete || !mounted) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 1 } }}
        onClick={handleEnterClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="fixed inset-0 z-[9999] overflow-hidden bg-[#FFF4F7] select-none cursor-pointer font-sans"
        style={{ perspective: '1800px' }}
      >
        {/* LIGHT COLOR BACKGROUND WITH VIDEO/IMAGE OVERLAY */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/wedding_gate_bg.jpg"
            className="absolute inset-0 h-full w-full object-cover opacity-30 filter brightness-110 saturate-150 transition-all duration-1000"
          >
            <source src="/videos/wedding-gate.mp4" type="video/mp4" />
          </video>

          {/* Light Pink & Rose Gold Glow Overlay */}
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${
              isEntering
                ? 'bg-[#FFF4F7]/40'
                : 'bg-gradient-to-t from-[#FFE8EF]/95 via-[#FFF4F7]/80 to-[#FFE8EF]/90'
            }`}
          />
        </div>

        {/* Central Luminous Golden Glow */}
        <motion.div
          initial={{ opacity: 0.4, scale: 0.9 }}
          animate={{
            opacity: isEntering ? 1 : isHovered ? 0.7 : 0.4,
            scale: isEntering ? 1.8 : isHovered ? 1.15 : 0.9,
          }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
        >
          <div className="w-[70vw] h-[70vw] max-w-[850px] max-h-[850px] rounded-full bg-gradient-radial from-[#F5E0B3] via-[#E8A0B8]/40 to-transparent blur-3xl" />
        </motion.div>

        {/* FLOATING HEARTS (BACKGROUND) - HYDRATION SAFE */}
        {!isEntering && (
          <div className="absolute inset-0 pointer-events-none z-15 overflow-hidden">
            {ambientHearts.map((h) => (
              <motion.div
                key={h.id}
                initial={{
                  y: '108vh',
                  x: `${h.x}vw`,
                  scale: 0.7,
                  opacity: 0,
                }}
                animate={{
                  y: '-10vh',
                  x: `${h.x}vw`,
                  scale: [0.7, 1.2, 1],
                  opacity: [0, 0.6, 0.6, 0],
                }}
                transition={{
                  duration: h.duration,
                  repeat: Infinity,
                  delay: h.delay,
                  ease: 'easeInOut',
                }}
                className="absolute text-[#D85C83]/60"
              >
                <Heart className="w-6 h-6 fill-current drop-shadow-sm" />
              </motion.div>
            ))}
          </div>
        )}

        {/* BURST FLOATING HEARTS ON CLICK */}
        {isEntering && (
          <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
            {burstHearts.map((h) => (
              <motion.div
                key={h.id}
                initial={{
                  scale: 0.2,
                  x: '0vw',
                  y: '0vh',
                  opacity: 0,
                }}
                animate={{
                  scale: [0.2, 1.5, 2.5],
                  x: `${h.x}vw`,
                  y: `${h.y}vh`,
                  opacity: [0, 1, 0],
                  rotate: (Math.random() - 0.5) * 60,
                }}
                transition={{
                  duration: h.duration,
                  delay: h.delay,
                  ease: 'easeOut',
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ color: h.color }}
              >
                <Heart
                  className="drop-shadow-lg fill-current"
                  style={{ width: `${h.size * 1.5}px`, height: `${h.size * 1.5}px` }}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* 3D CARVED LIGHT PALACE GATES WRAPPER */}
        <div className="absolute inset-0 w-full h-full flex justify-between pointer-events-auto z-20">
          
          {/* LEFT LIGHT GATED DOOR */}
          <motion.div
            initial={{ x: '0%', rotateY: '0deg' }}
            animate={{
              x: isEntering ? '-100%' : '0%',
              rotateY: isEntering ? '-12deg' : '0deg',
            }}
            transition={{
              duration: 2,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="w-1/2 h-full border-r-4 border-[#D4AF6A] shadow-2xl origin-left transform-gpu overflow-hidden relative group"
            style={{
              backgroundColor: '#FFE8EF',
              backgroundImage: `
                radial-gradient(circle at 40% 30%, rgba(212, 175, 106, 0.35) 0%, transparent 60%),
                radial-gradient(circle at 70% 80%, rgba(232, 160, 184, 0.5) 0%, transparent 50%),
                linear-gradient(180deg, #FFF4F7 0%, #FFE8EF 100%)
              `,
            }}
          >
            {/* Elegant Floral Frame Borders */}
            <div className="absolute inset-4 sm:inset-10 border-4 border-[#D4AF6A]/60 rounded-t-full p-6 flex flex-col justify-between items-center">
              
              {/* Top Rose Gold Lotus Emblem */}
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full border-2 border-[#D4AF6A] flex items-center justify-center bg-[#FFF4F7] shadow-xl group-hover:scale-105 transition-transform duration-500">
                <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-[#D85C83] fill-[#D85C83]" />
              </div>

              {/* Glowing Brass Ring Handle */}
              <div className="my-auto relative flex items-center justify-center">
                <motion.div
                  animate={{ rotate: isEntering ? -45 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#F5E0B3] via-[#D4AF6A] to-[#B76E79] border-4 border-white flex items-center justify-center shadow-2xl group-hover:shadow-[0_0_30px_rgba(216,92,131,0.8)] transition-all"
                >
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-[#5A2638] bg-[#FFE8EF] flex items-center justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#D85C83]" />
                  </div>
                </motion.div>
              </div>

              <div className="h-6" />
            </div>
          </motion.div>

          {/* RIGHT LIGHT GATED DOOR */}
          <motion.div
            initial={{ x: '0%', rotateY: '0deg' }}
            animate={{
              x: isEntering ? '100%' : '0%',
              rotateY: isEntering ? '12deg' : '0deg',
            }}
            transition={{
              duration: 2,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="w-1/2 h-full border-l-4 border-[#D4AF6A] shadow-2xl origin-right transform-gpu overflow-hidden relative group"
            style={{
              backgroundColor: '#FFE8EF',
              backgroundImage: `
                radial-gradient(circle at 60% 30%, rgba(212, 175, 106, 0.35) 0%, transparent 60%),
                radial-gradient(circle at 30% 80%, rgba(232, 160, 184, 0.5) 0%, transparent 50%),
                linear-gradient(180deg, #FFF4F7 0%, #FFE8EF 100%)
              `,
            }}
          >
            {/* Elegant Floral Frame Borders */}
            <div className="absolute inset-4 sm:inset-10 border-4 border-[#D4AF6A]/60 rounded-t-full p-6 flex flex-col justify-between items-center">
              
              {/* Top Rose Gold Lotus Emblem */}
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full border-2 border-[#D4AF6A] flex items-center justify-center bg-[#FFF4F7] shadow-xl group-hover:scale-105 transition-transform duration-500">
                <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-[#D85C83] fill-[#D85C83]" />
              </div>

              {/* Glowing Brass Ring Handle */}
              <div className="my-auto relative flex items-center justify-center">
                <motion.div
                  animate={{ rotate: isEntering ? 45 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#F5E0B3] via-[#D4AF6A] to-[#B76E79] border-4 border-white flex items-center justify-center shadow-2xl group-hover:shadow-[0_0_30px_rgba(216,92,131,0.8)] transition-all"
                >
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border-2 border-[#5A2638] bg-[#FFE8EF] flex items-center justify-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#D85C83]" />
                  </div>
                </motion.div>
              </div>

              <div className="h-6" />
            </div>
          </motion.div>

        </div>

        {/* CLEAN OVERLAY CONTENT */}
        <motion.div
          animate={{
            opacity: isEntering ? 0 : 1,
            scale: isEntering ? 0.92 : 1,
          }}
          transition={{ duration: 0.6 }}
          className="relative z-40 h-full max-w-2xl mx-auto px-6 flex flex-col items-center justify-center text-center pointer-events-auto font-sans"
        >
          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#5A2638] drop-shadow-sm uppercase mb-8"
          >
            WEDDINGS THAT<br />
            <span className="text-[#D85C83]">FEEL LIKE MAGIC</span>
          </motion.h1>

          {/* Clean Primary Pill Button: ENTER WEBSITE */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              handleEnterClick();
            }}
            disabled={isEntering}
            className="px-12 py-5 rounded-full bg-[#D85C83] text-white font-sans font-extrabold text-sm sm:text-base tracking-[0.2em] uppercase border-2 border-white shadow-[0_10px_35px_rgba(216,92,131,0.4)] hover:bg-[#5A2638] hover:border-[#D4AF6A] hover:shadow-[0_0_40px_rgba(212,175,106,0.8)] transition-all duration-300 pointer-events-auto"
          >
            {isEntering ? 'ENTERING...' : 'ENTER WEBSITE'}
          </motion.button>

        </motion.div>

        {/* Bottom Right Skip Button */}
        <button
          onClick={handleSkip}
          className="fixed bottom-6 right-6 z-50 px-4 py-2 rounded-full bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A] text-xs font-sans font-bold tracking-wider uppercase shadow-xl hover:bg-[#D85C83] hover:text-white transition-colors pointer-events-auto"
        >
          Skip →
        </button>

      </motion.div>
    </AnimatePresence>
  );
}
