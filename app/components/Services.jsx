'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, Calendar, Flower2, Camera, Sparkle, Utensils, Music, ArrowRight, X, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedService, setSelectedService] = useState(null);

  // Curated 6 Main Service Offerings for 3 x 2 Grid Layout with Tailored Object Positions
  const servicesData = [
    {
      id: 'planning',
      category: 'Planning',
      title: 'Full Wedding Planning & Coordination',
      subtitle: 'Complete 360° Management & Muhurtham Execution',
      description: 'End-to-end event conceptualization, vendor management, muhurtham scheduling, guest hospitality, and stress-free on-day execution.',
      icon: Calendar,
      src: '/images/wedding_gate_bg.jpg',
      objectPosition: 'object-center',
      price: 'Starting from ₹1,50,000',
      highlights: [
        'Dedicated Senior Event Director & On-Site Managers',
        'Vendor Contract Negotiation & Muhurtham Logistics',
        'Guest RSVP Tracking & Airport Transfers',
        '24/7 Family Liaison Support',
      ],
      details: 'Our flagship wedding planning service ensures your family can relax and cherish every moment. We manage vendor timelines, holy ritual preparations, guest hospitality desks, and emergency contingencies.',
    },
    {
      id: 'decor',
      category: 'Decoration',
      title: 'Luxury Stage & Mandap Decoration',
      subtitle: 'Lotus & Rose Floral Canopies with Brass Diyas',
      description: 'Traditional lotus arches, marigold garlands, brass oil lamps, jasmine floral canopies, and royal stage backdrops with ambient lighting.',
      icon: Flower2,
      src: '/images/wedding_services_decor.jpg',
      objectPosition: 'object-center',
      price: 'Starting from ₹2,00,000',
      highlights: [
        'Handcrafted Fresh Floral Mandap & Lotus Arch',
        'Traditional Brass Diya Lamps & Candle Trails',
        'Royal Reception Stage Backdrop & Photo Booth',
        'Custom Entrance Floral Arch & Aisle Decor',
      ],
      details: 'Transform your venue into a divine palace. We specialize in authentic South Indian floral art using fresh marigolds, red roses, white jasmine, and handcrafted brassware.',
    },
    {
      id: 'photography',
      category: 'Photography',
      title: 'Cinematic 4K Films & Photography',
      subtitle: '4K Drone Aerial Coverage & Coffee-Table Albums',
      description: 'Pre-wedding couple shoots, 4K aerial drone coverage, documentary wedding films, and premium handcrafted coffee-table albums.',
      icon: Camera,
      src: '/images/couple.jpg',
      objectPosition: 'object-top',
      price: 'Starting from ₹1,80,000',
      highlights: [
        'Team of 6 Senior Photographers & Cinematographers',
        '4K Aerial Drone Coverage & Live LED Screen Stream',
        'Pre-Wedding Concept Film Shoot',
        'Handcrafted Premium Leather Album Sets',
      ],
      details: 'Capture every emotional smile, sacred ritual, and joyful tear. Our cinematic films tell your love story with high-definition clarity and artistic grading.',
    },
    {
      id: 'makeup',
      category: 'Makeup',
      title: 'Bridal Makeup & Silk Styling',
      subtitle: 'HD Airbrush Makeup & Traditional Kanjivaram Pleating',
      description: 'HD Airbrush bridal makeup, traditional South Indian saree draping with silk pleats, fresh jasmine hairstyle, and groom grooming.',
      icon: Sparkle,
      src: '/images/bride.jpg',
      objectPosition: 'object-top',
      price: 'Starting from ₹35,000',
      highlights: [
        'Senior Celebrity Bridal Artist & Hair Stylists',
        'Waterproof HD Airbrush Makeup & Trial Session',
        'Authentic Silk Saree Draping & Hair Flowers',
        'Touch-up Assistance Throughout Muhurtham',
      ],
      details: 'Enhance your natural beauty for your sacred wedding day. Our celebrity stylists bring out timeless elegance with long-lasting airbrush makeup and traditional saree pleating.',
    },
    {
      id: 'catering',
      category: 'Catering',
      title: 'Traditional Feast & Gourmet Catering',
      subtitle: 'Authentic 14-Item Banana Leaf Kalyanam Feast',
      description: 'Authentic 14-to-21 item South Indian Kalyanam feast served on banana leaves along with global live dessert counters.',
      icon: Utensils,
      src: '/images/wedding_services_decor.jpg',
      objectPosition: 'object-center',
      price: 'Starting from ₹850 / Plate',
      highlights: [
        'Authentic South Indian Master Chefs',
        'Fresh Banana Leaf Service with Traditional Menu',
        'Live Desserts, Filter Coffee & Ice Cream Stalls',
        'Hygiene Certified Service Staff',
      ],
      details: 'Treat your guests to an unforgettable culinary journey. From hot payasam and crispy vada to aromatic sambar and authentic filter coffee, every dish is crafted with love.',
    },
    {
      id: 'entertainment',
      category: 'Entertainment',
      title: 'Live Carnatic & Sangeet Entertainment',
      subtitle: 'Live Carnatic Ensemble, Sangeet DJ & Dance Troupe',
      description: 'Traditional Nadaswaram ensembles, live Carnatic fusion bands, choreographers, and energetic Sangeet DJ sound systems.',
      icon: Music,
      src: '/images/groom.jpg',
      objectPosition: 'object-top',
      price: 'Starting from ₹60,000',
      highlights: [
        'Traditional Nadaswaram & Thavil Masters for Muhurtham',
        'Live Carnatic Fusion Band for Welcome Reception',
        'Celebrity DJ & High-Power Intelligent Lighting',
        'Sangeet Choreography for Family Members',
      ],
      details: 'Keep your guests spellbound with divine traditional music during holy rituals and high-energy dance beats during Sangeet night.',
    },
  ];

  const categories = ['All', 'Planning', 'Decoration', 'Photography', 'Makeup', 'Catering', 'Entertainment'];

  const filteredServices = activeCategory === 'All'
    ? servicesData
    : servicesData.filter((s) => s.category === activeCategory);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 px-4 bg-[#FFF4F7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-2"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-cinzel text-xs uppercase tracking-[0.2em] font-bold">
              ✦ Luxury Offerings ✦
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
            Everything You Need For Your Perfect Day
          </motion.h2>
          <p className="font-cormorant italic text-base sm:text-xl text-[#B76E79] mt-2 max-w-2xl mx-auto">
            From the first idea to the final celebration, we take care of every beautiful detail
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A] shadow-md scale-105'
                  : 'bg-[#FFE8EF] text-[#5A2638] hover:bg-[#D85C83] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 6 CARDS IN 3 COLUMNS x 2 ROWS FORMAT (UN-CROPPED PROPER POSITIONING) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((svc, idx) => {
              const IconComp = svc.icon;
              return (
                <motion.div
                  key={svc.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group rounded-3xl bg-[#FFE8EF]/60 border-2 border-[#D4AF6A]/40 shadow-xl hover:shadow-2xl hover:border-[#D85C83] transition-all duration-500 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Image Banner Container with Increased Height & Object-Top Positioning */}
                    <div className="relative w-full h-72 sm:h-80 overflow-hidden cursor-pointer bg-[#5A2638]" onClick={() => setSelectedService(svc)}>
                      <Image
                        src={svc.src}
                        alt={svc.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className={`object-cover ${svc.objectPosition} group-hover:scale-105 transition-transform duration-700 opacity-95`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#5A2638] via-transparent to-transparent" />
                      
                      <div className="absolute top-4 left-4 p-2.5 rounded-2xl bg-[#5A2638]/90 text-[#D4AF6A] border border-[#D4AF6A] shadow-lg">
                        <IconComp className="w-5 h-5" />
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                        <span className="px-3 py-1 rounded-full bg-[#D85C83] text-white font-cinzel text-[11px] font-bold uppercase tracking-wider shadow-md">
                          {svc.price}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedService(svc);
                          }}
                          className="px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-md font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-white hover:text-[#5A2638] transition-colors"
                        >
                          Details ➔
                        </button>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <span className="font-cormorant italic text-xs text-[#B76E79] font-semibold block mb-1">
                        {svc.subtitle}
                      </span>
                      <h3 className="font-cinzel text-xl font-bold text-[#5A2638] mb-2.5 group-hover:text-[#D85C83] transition-colors">
                        {svc.title}
                      </h3>
                      <p className="font-sans text-xs text-[#5A2638]/80 leading-relaxed mb-4">
                        {svc.description}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-1.5 pt-3 border-t border-[#B76E79]/20 mb-4 text-xs font-sans text-[#5A2638]">
                        {svc.highlights.slice(0, 2).map((hl) => (
                          <div key={hl} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#D85C83] shrink-0" />
                            <span className="font-medium">{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="px-6 pb-6 flex items-center gap-3">
                    <button
                      onClick={scrollToContact}
                      className="w-full py-3.5 rounded-xl bg-[#5A2638] text-[#D4AF6A] font-cinzel font-bold text-xs uppercase tracking-widest border border-[#D4AF6A] hover:bg-[#D85C83] hover:text-white transition-all flex items-center justify-center gap-2 shadow-md"
                    >
                      <span>Enquiry Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* INTERACTIVE SERVICE DETAILS MODAL */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full bg-[#FFF4F7] rounded-3xl p-6 sm:p-10 border-2 border-[#D4AF6A] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-[#FFE8EF] text-[#5A2638] hover:bg-[#D85C83] hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden mb-6 bg-[#5A2638]">
                  <Image
                    src={selectedService.src}
                    alt={selectedService.title}
                    fill
                    sizes="100vw"
                    className={`object-cover ${selectedService.objectPosition}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5A2638] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6 text-white">
                    <span className="px-3 py-1 rounded-full bg-[#D85C83] text-white font-cinzel text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                      {selectedService.price}
                    </span>
                    <h3 className="font-cinzel text-3xl font-bold">{selectedService.title}</h3>
                  </div>
                </div>

                <div className="space-y-4 text-[#5A2638]">
                  <p className="font-cormorant italic text-lg sm:text-xl text-[#B76E79] font-semibold">
                    "{selectedService.subtitle}"
                  </p>
                  <p className="font-sans text-sm leading-relaxed text-[#5A2638]/90">
                    {selectedService.details}
                  </p>

                  <div className="pt-4 border-t border-[#B76E79]/20">
                    <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#5A2638] mb-3">
                      What's Included:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
                      {selectedService.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#FFE8EF]/80 border border-[#D4AF6A]/30">
                          <CheckCircle2 className="w-4 h-4 text-[#D85C83] shrink-0" />
                          <span className="font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => {
                        setSelectedService(null);
                        scrollToContact();
                      }}
                      className="flex-1 py-4 rounded-full bg-[#D85C83] text-white font-cinzel font-bold text-xs uppercase tracking-widest shadow-xl hover:bg-[#5A2638] transition-colors flex items-center justify-center gap-2"
                    >
                      <span>Enquiry Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setSelectedService(null)}
                      className="py-4 px-8 rounded-full bg-[#FFE8EF] text-[#5A2638] font-cinzel font-bold text-xs uppercase tracking-widest border border-[#D4AF6A] hover:bg-[#D4AF6A] transition-colors"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
