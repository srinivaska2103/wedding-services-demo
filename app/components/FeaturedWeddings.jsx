'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, MapPin, ArrowRight, Heart, X } from 'lucide-react';

export default function FeaturedWeddings() {
  const [activeStory, setActiveStory] = useState(null);

  const portfolio = [
    {
      id: 1,
      couple: 'Ananya & Arjun',
      location: 'Madurai Palace Grounds',
      type: 'Traditional South Indian Kalyanam',
      image: '/images/couple.jpg',
      guests: '800 Guests',
      story: 'A grand temple-inspired celebration with 10,000 marigolds, 14-item banana leaf feast, and a live 8-piece Carnatic ensemble.',
    },
    {
      id: 2,
      couple: 'Kavya & Rohan',
      location: 'Chennai Beachside Resort',
      type: 'Luxury Sunset Beach Kalyanam',
      image: '/images/bride.jpg',
      guests: '450 Guests',
      story: 'Bespoke floral lotus mandap framed against the Bay of Bengal ocean horizon, followed by an evening Sangeet dance gala.',
    },
    {
      id: 3,
      couple: 'Priya & Sidharth',
      location: 'Bengaluru Heritage Palace',
      type: 'Royal Indo-Traditional Wedding',
      image: '/images/groom.jpg',
      guests: '1200 Guests',
      story: 'A lavish 3-day royal affair featuring vintage car arrivals, 4K aerial documentary films, and royal fine dining.',
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-4 bg-[#FFE8EF]/30 relative overflow-hidden">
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
              Recent Celebrations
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
            Celebrations We've Crafted
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolio.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onClick={() => setActiveStory(item)}
              className="group relative h-[420px] rounded-3xl overflow-hidden cursor-pointer shadow-xl border border-[#D4AF6A]/40 bg-[#5A2638]"
            >
              <Image
                src={item.image}
                alt={item.couple}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#5A2638] via-[#5A2638]/40 to-transparent p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-[#F5E0B3] text-xs font-sans mb-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </div>

                <h3 className="font-cinzel text-2xl font-bold text-white mb-1">
                  {item.couple}
                </h3>
                <p className="font-cormorant italic text-sm text-pink-200 mb-4">
                  {item.type}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-white/20">
                  <span className="font-cinzel text-xs font-bold text-[#D4AF6A] uppercase tracking-wider flex items-center gap-1">
                    <span>View Story</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <Heart className="w-4 h-4 text-[#D85C83] fill-[#D85C83]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Story Modal */}
        <AnimatePresence>
          {activeStory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveStory(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-2xl w-full bg-[#FFF4F7] rounded-3xl p-6 sm:p-8 border-2 border-[#D4AF6A] shadow-2xl overflow-hidden"
              >
                <button
                  onClick={() => setActiveStory(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-[#FFE8EF] text-[#5A2638] hover:bg-[#D85C83] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative w-full h-64 rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={activeStory.image}
                    alt={activeStory.couple}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5A2638]/70 to-transparent" />
                  <div className="absolute bottom-4 left-6 text-white">
                    <h3 className="font-cinzel text-3xl font-bold">{activeStory.couple}</h3>
                    <span className="font-sans text-xs text-pink-200 uppercase">{activeStory.location}</span>
                  </div>
                </div>

                <div className="space-y-3 font-sans text-sm text-[#5A2638]">
                  <div className="flex items-center gap-4 text-xs font-semibold uppercase text-[#D85C83]">
                    <span>✦ {activeStory.type}</span>
                    <span>• {activeStory.guests}</span>
                  </div>
                  <p className="font-cormorant italic text-base sm:text-lg leading-relaxed text-[#5A2638]/90">
                    "{activeStory.story}"
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
