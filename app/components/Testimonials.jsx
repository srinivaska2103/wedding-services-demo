'use client';

import { motion } from 'framer-motion';
import { Sparkles, Star, Quote, Heart } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      couple: 'Ananya & Arjun',
      location: 'Madurai',
      type: 'Traditional Kalyanam',
      rating: 5,
      quote: 'Everything was beautifully managed down to the exact muhurtham minute! We could actually sit back and enjoy our wedding without stressing over a single detail.',
    },
    {
      id: 2,
      couple: 'Kavya & Rohan',
      location: 'Chennai',
      type: 'Sunset Beach Wedding',
      rating: 5,
      quote: 'The lotus mandap decoration and 4K cinematic film team exceeded our highest expectations. Our guests are still raving about the banana leaf feast!',
    },
    {
      id: 3,
      couple: 'Priya & Sidharth',
      location: 'Bengaluru',
      type: 'Royal Palace Kalyanam',
      rating: 5,
      quote: 'Flawless execution from guest transportation to stage decor. The team felt like family members taking care of every ritual with deep reverence.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 bg-[#FFE8EF]/30 relative overflow-hidden">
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
              Testimonials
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
            Loved By Couples, Trusted By Families
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-8 rounded-3xl bg-[#FFF4F7] border border-[#D4AF6A]/40 shadow-lg relative flex flex-col justify-between hover:border-[#D85C83] transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-[#E8A0B8]/60 absolute top-4 right-6" />

              <div>
                <div className="flex items-center gap-1 text-[#D4AF6A] mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF6A]" />
                  ))}
                </div>

                <p className="font-cormorant italic text-base sm:text-lg text-[#5A2638] leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#B76E79]/20 flex items-center justify-between">
                <div>
                  <h4 className="font-cinzel text-base font-bold text-[#5A2638]">{t.couple}</h4>
                  <span className="font-sans text-xs text-[#B76E79] font-medium">{t.location} • {t.type}</span>
                </div>
                <Heart className="w-4 h-4 text-[#D85C83] fill-[#D85C83]" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
