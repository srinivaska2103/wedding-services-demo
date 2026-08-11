'use client';

import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';

export default function StorySection() {
  const storyEvents = [
    {
      year: '2020',
      title: 'The First Meeting',
      subtitle: 'Music in Chennai',
      description: 'We crossed paths at a traditional Carnatic kutcheri in Mylapore during December music season. A shared love for Raga Kalyani sparked our first conversation.',
    },
    {
      year: '2022',
      title: 'A Beautiful Friendship',
      subtitle: 'Coffee & Shared Dreams',
      description: 'Years of filter coffee chats, weekend heritage walks across South Indian temples, and deep conversations turned our acquaintance into an inseparable bond.',
    },
    {
      year: '2024',
      title: 'The Proposal',
      subtitle: 'Kovalam Sunset',
      description: 'Under the golden sunset sky at Kovalam beach, surrounded by waves and jasmine garlands, Vikram asked the question that changed our lives forever.',
    },
    {
      year: '2026',
      title: 'Our Wedding Day',
      subtitle: 'Beginning of Forever',
      description: 'With the blessings of our elders and loved ones, we step together into sacred matrimonial bliss to begin our journey as one.',
    },
  ];

  return (
    <section id="story" className="py-20 px-4 bg-[#FFF4F7] relative overflow-hidden">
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
              Our Journey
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
            Our Love Story
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Timeline Desktop (Grid 4) / Mobile (Vertical) */}
        <div className="relative">
          {/* Vertical Connecting Line for Mobile */}
          <div className="md:hidden absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#E8A0B8] via-[#D85C83] to-[#D4AF6A]" />

          {/* Horizontal Connecting Line for Desktop */}
          <div className="hidden md:block absolute top-12 left-10 right-10 h-[2px] bg-gradient-to-r from-[#E8A0B8] via-[#D85C83] to-[#D4AF6A]" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {storyEvents.map((event, idx) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Year Pill / Node */}
                <div className="w-16 h-16 rounded-full bg-[#5A2638] border-4 border-[#FFF4F7] text-[#D4AF6A] flex items-center justify-center font-cinzel font-bold text-sm shadow-lg group-hover:bg-[#D85C83] group-hover:text-white transition-colors duration-300 mb-6">
                  {event.year}
                </div>

                {/* Content Card */}
                <div className="p-6 rounded-2xl bg-[#FFE8EF]/80 border border-[#D4AF6A]/30 shadow-md group-hover:shadow-xl group-hover:border-[#D85C83] transition-all duration-300 w-full h-full flex flex-col justify-between">
                  <div>
                    <span className="font-cormorant italic text-xs text-[#B76E79] uppercase tracking-wider block mb-1">
                      {event.subtitle}
                    </span>
                    <h3 className="font-cinzel text-xl font-bold text-[#5A2638] mb-3">
                      {event.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#5A2638]/80 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#B76E79]/20 flex justify-center">
                    <Heart className="w-4 h-4 text-[#D85C83] fill-[#D85C83]/30 group-hover:fill-[#D85C83] transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
