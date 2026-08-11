'use client';

import { motion } from 'framer-motion';

export default function TempleDoors({ isOpen, isUnlatching }) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-30 perspective-1000">
      {/* Golden Light Beam behind the doors */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: isUnlatching || isOpen ? 1 : 0,
          scale: isUnlatching || isOpen ? 1.2 : 0.8,
        }}
        transition={{ duration: 2, ease: 'easeOut' }}
        className="absolute inset-0 flex items-center justify-center bg-gradient-radial from-[#F5E0B3]/80 via-[#D85C83]/30 to-transparent z-10"
      />

      {/* Door Frame Wrapper */}
      <div className="relative w-full h-full flex justify-between items-stretch select-none">
        
        {/* LEFT TEMPLE DOOR */}
        <motion.div
          initial={{ rotateY: 0, x: 0 }}
          animate={{
            rotateY: isOpen ? -95 : 0,
            x: isOpen ? '-20%' : '0%',
            opacity: isOpen ? 0.2 : 1,
          }}
          transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-1/2 h-full bg-[#3B1724] border-r-4 border-[#D4AF6A] shadow-2xl origin-left transform-gpu overflow-hidden z-20"
          style={{
            backgroundImage: `radial-gradient(circle at 30% 30%, rgba(212, 175, 106, 0.15) 0%, transparent 60%), linear-gradient(180deg, #4A1E2E 0%, #2A0F19 100%)`,
          }}
        >
          {/* Carved Wood Texture Overlay */}
          <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[radial-gradient(#D4AF6A_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Intricate Carved Wood Panels */}
          <div className="absolute inset-4 sm:inset-10 border-4 border-[#D4AF6A]/60 rounded-t-full p-4 flex flex-col justify-between items-center">
            {/* Top Temple Arch Motif */}
            <div className="w-24 h-24 sm:w-40 sm:h-40 rounded-full border-2 border-[#D4AF6A]/50 flex items-center justify-center bg-[#5A2638]/40">
              <div className="w-16 h-16 sm:w-28 sm:h-28 rounded-full border border-[#D4AF6A]/70 flex items-center justify-center">
                <span className="text-[#D4AF6A] text-2xl sm:text-4xl font-cinzel">🪷</span>
              </div>
            </div>

            {/* Brass Ring Handle */}
            <div className="my-auto relative flex items-center justify-center">
              <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#F5E0B3] via-[#D4AF6A] to-[#8C5E28] border-2 border-[#FFE8EF] flex items-center justify-center shadow-lg">
                <div className="w-6 h-6 sm:w-10 sm:h-10 rounded-full border-2 border-[#4A1E2E]" />
              </div>
            </div>

            {/* Bottom Floral Carving */}
            <div className="w-full text-center pb-4">
              <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF6A]/60 to-transparent my-2" />
              <span className="text-[#D4AF6A]/80 text-xs sm:text-sm font-cinzel tracking-widest uppercase">
                ✦ SREE ✦
              </span>
            </div>
          </div>

          {/* Jasmine Garland hanging down left door */}
          <div className="absolute top-0 right-2 w-4 sm:w-8 h-full flex flex-col items-center gap-1 opacity-90 pointer-events-none">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="w-3 h-3 sm:w-6 sm:h-6 rounded-full bg-white shadow-sm border border-pink-200" />
            ))}
          </div>
        </motion.div>

        {/* RIGHT TEMPLE DOOR */}
        <motion.div
          initial={{ rotateY: 0, x: 0 }}
          animate={{
            rotateY: isOpen ? 95 : 0,
            x: isOpen ? '20%' : '0%',
            opacity: isOpen ? 0.2 : 1,
          }}
          transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-1/2 h-full bg-[#3B1724] border-l-4 border-[#D4AF6A] shadow-2xl origin-right transform-gpu overflow-hidden z-20"
          style={{
            backgroundImage: `radial-gradient(circle at 70% 30%, rgba(212, 175, 106, 0.15) 0%, transparent 60%), linear-gradient(180deg, #4A1E2E 0%, #2A0F19 100%)`,
          }}
        >
          {/* Carved Wood Texture Overlay */}
          <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[radial-gradient(#D4AF6A_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Intricate Carved Wood Panels */}
          <div className="absolute inset-4 sm:inset-10 border-4 border-[#D4AF6A]/60 rounded-t-full p-4 flex flex-col justify-between items-center">
            {/* Top Temple Arch Motif */}
            <div className="w-24 h-24 sm:w-40 sm:h-40 rounded-full border-2 border-[#D4AF6A]/50 flex items-center justify-center bg-[#5A2638]/40">
              <div className="w-16 h-16 sm:w-28 sm:h-28 rounded-full border border-[#D4AF6A]/70 flex items-center justify-center">
                <span className="text-[#D4AF6A] text-2xl sm:text-4xl font-cinzel">🪷</span>
              </div>
            </div>

            {/* Brass Ring Handle */}
            <div className="my-auto relative flex items-center justify-center">
              <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#F5E0B3] via-[#D4AF6A] to-[#8C5E28] border-2 border-[#FFE8EF] flex items-center justify-center shadow-lg">
                <div className="w-6 h-6 sm:w-10 sm:h-10 rounded-full border-2 border-[#4A1E2E]" />
              </div>
            </div>

            {/* Bottom Floral Carving */}
            <div className="w-full text-center pb-4">
              <div className="h-1 bg-gradient-to-r from-transparent via-[#D4AF6A]/60 to-transparent my-2" />
              <span className="text-[#D4AF6A]/80 text-xs sm:text-sm font-cinzel tracking-widest uppercase">
                ✦ KALYAAN ✦
              </span>
            </div>
          </div>

          {/* Jasmine Garland hanging down right door */}
          <div className="absolute top-0 left-2 w-4 sm:w-8 h-full flex flex-col items-center gap-1 opacity-90 pointer-events-none">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="w-3 h-3 sm:w-6 sm:h-6 rounded-full bg-white shadow-sm border border-pink-200" />
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
