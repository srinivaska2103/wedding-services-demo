'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Heart, Sparkles } from 'lucide-react';

export default function CoupleSection() {
  return (
    <section id="couple" className="py-20 px-4 bg-[#FFE8EF]/40 relative overflow-hidden">
      {/* Background Motifs */}
      <div className="max-w-6xl mx-auto">
        
        {/* Section Title Header */}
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
              The Blessed Union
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
            Bride &amp; Groom
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Bride & Groom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* BRIDE CARD */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-gradient-to-tr from-[#D4AF6A] via-[#E8A0B8] to-[#D85C83] shadow-xl overflow-hidden mb-6 group-hover:shadow-[0_0_30px_rgba(216,92,131,0.4)] transition-all duration-500">
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#FFF4F7]">
                <Image
                  src="/images/bride.jpg"
                  alt="Ananya - South Indian Bride"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>

            <span className="font-cormorant italic text-lg text-[#B76E79]">The Bride</span>
            <h3 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#5A2638] mt-1 mb-2">
              ANANYA RAMASWAMY
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#5A2638]/80 max-w-sm leading-relaxed px-4">
              Daughter of Smt. Sundari &amp; Shri. Ramaswamy Sundaram. An architect with a passion for classical Bharatanatyam dance, traditional art, and soulful music.
            </p>
          </motion.div>

          {/* GROOM CARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-gradient-to-tr from-[#D85C83] via-[#E8A0B8] to-[#D4AF6A] shadow-xl overflow-hidden mb-6 group-hover:shadow-[0_0_30px_rgba(212,175,106,0.4)] transition-all duration-500">
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#FFF4F7]">
                <Image
                  src="/images/groom.jpg"
                  alt="Vikram - South Indian Groom"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>

            <span className="font-cormorant italic text-lg text-[#B76E79]">The Groom</span>
            <h3 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#5A2638] mt-1 mb-2">
              VIKRAM KRISHNAN
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#5A2638]/80 max-w-sm leading-relaxed px-4">
              Son of Smt. Lakshmi &amp; Shri. Krishnan Venkat. A technology entrepreneur who loves mountain trekking, traditional Carnatic violin, and culinary explorations.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
