'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Destinations() {
  const cities = [
    { name: 'Madurai', tag: 'Temple Heritage', src: '/images/temple_door.jpg' },
    { name: 'Chennai', tag: 'Coastal Luxury', src: '/images/couple.jpg' },
    { name: 'Coimbatore', tag: 'Lush Gardens', src: '/images/wedding_services_decor.jpg' },
    { name: 'Bangalore', tag: 'Royal Palaces', src: '/images/wedding_gate_bg.jpg' },
    { name: 'Trichy', tag: 'Cultural Traditions', src: '/images/bride.jpg' },
    { name: 'Thanjavur', tag: 'Imperial Royalty', src: '/images/groom.jpg' },
  ];

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="destinations" className="py-20 px-4 bg-[#FFF4F7] relative overflow-hidden">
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
              Preferred Destinations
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
            Beautiful Weddings, Wherever You Dream
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cities.map((city, idx) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={scrollToContact}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer shadow-lg border border-[#D4AF6A]/30 bg-[#5A2638]"
            >
              <Image
                src={city.src}
                alt={city.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#5A2638]/90 via-transparent to-transparent p-4 flex flex-col justify-end text-center">
                <span className="font-cinzel text-[10px] text-[#F5E0B3] uppercase tracking-wider block mb-1">
                  {city.tag}
                </span>
                <h3 className="font-cinzel text-lg font-bold text-white mb-2">
                  {city.name}
                </h3>
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-[#D4AF6A] flex items-center justify-center gap-1 group-hover:underline">
                  <span>Enquiry Now</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
