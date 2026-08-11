'use client';

import { motion } from 'framer-motion';
import { Sparkles, Check, Heart, ArrowRight } from 'lucide-react';

export default function Packages() {
  const packages = [
    {
      id: 'essential',
      name: 'Essential Kalyanam',
      tagline: 'Ideal for Intimate Celebrations',
      price: '₹3,50,000',
      popular: false,
      features: [
        'End-to-End Wedding Planning',
        'Traditional Mandap & Stage Decor',
        'Vendor Management & Scheduling',
        'HD Photography & Digital Album',
        'Guest Coordination (Up to 250 Guests)',
        'On-Day Operations Manager',
      ],
      cta: 'Get Started',
    },
    {
      id: 'signature',
      name: 'Signature Royal',
      tagline: 'Our Most Loved Comprehensive Package',
      price: '₹7,50,000',
      popular: true,
      features: [
        'Full 2-Day Event Management',
        'Luxury Lotus & Fresh Floral Mandap',
        'Cinematic 4K Photography & Drone',
        'Bridal HD Airbrush Styling',
        'Traditional Banquets Catering Coordination',
        'Live Carnatic Instrumental Ensemble',
        'Dedicated Wedding Concierge Team',
        'Custom Web & Digital Invitations',
      ],
      cta: 'Plan My Wedding',
    },
    {
      id: 'royal',
      name: 'Royal Heritage Luxury',
      tagline: 'Bespoke Luxury for Grand Palace Weddings',
      price: '₹14,50,000+',
      popular: false,
      features: [
        'Bespoke Multi-Day Palace Management',
        'Custom Designer Stage & Venue Styling',
        'International Cinematic Film Production',
        'Top-Tier Celebrity Bridal Artists',
        'Royal Gourmet Catering & Beverage Bar',
        'Live Sangeet Troupe & DJ Production',
        'Chauffeur Vintage Car Transport',
        'VIP Hospitality & Hotel Booking Desk',
        '24/7 Senior Wedding Director',
      ],
      cta: 'Reserve Royal Package',
    },
  ];

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="packages" className="py-20 px-4 bg-[#FFF4F7] relative overflow-hidden">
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
              Transparent Curations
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
            Wedding Packages
          </motion.h2>
          <p className="font-cormorant italic text-base sm:text-xl text-[#B76E79] mt-2">
            Tailored pricing tiers designed for intimate to grand luxury weddings
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#5A2638] to-[#3B1724] text-white border-2 border-[#D4AF6A] shadow-2xl scale-105 z-10'
                  : 'bg-[#FFE8EF]/60 text-[#5A2638] border border-[#D4AF6A]/40 shadow-lg hover:border-[#D85C83]'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#D85C83] text-white font-cinzel text-[10px] font-bold uppercase tracking-widest border border-white shadow-md">
                  ★ MOST POPULAR ★
                </div>
              )}

              <div>
                <h3 className={`font-cinzel text-2xl font-bold mb-1 ${pkg.popular ? 'text-[#F5E0B3]' : 'text-[#5A2638]'}`}>
                  {pkg.name}
                </h3>
                <p className={`font-cormorant italic text-xs mb-6 ${pkg.popular ? 'text-pink-200' : 'text-[#B76E79]'}`}>
                  {pkg.tagline}
                </p>

                <div className={`font-cinzel text-3xl font-bold mb-6 ${pkg.popular ? 'text-white' : 'text-[#5A2638]'}`}>
                  {pkg.price}
                </div>

                <ul className="space-y-3 font-sans text-xs sm:text-sm mb-8 border-t border-current/20 pt-6">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3">
                      <Check className={`w-4 h-4 shrink-0 ${pkg.popular ? 'text-[#D4AF6A]' : 'text-[#D85C83]'}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={scrollToContact}
                className={`w-full py-4 rounded-full font-cinzel font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 group ${
                  pkg.popular
                    ? 'bg-[#D85C83] text-white border border-[#B76E79] hover:bg-white hover:text-[#5A2638] shadow-lg'
                    : 'bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A] hover:bg-[#D85C83] hover:text-white'
                }`}
              >
                <span>{pkg.cta}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
