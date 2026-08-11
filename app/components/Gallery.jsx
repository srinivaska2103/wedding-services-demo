'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Heart, Maximize2, X, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeImage, setActiveImage] = useState(null);
  const [likes, setLikes] = useState({
    1: 64,
    2: 88,
    3: 52,
    4: 91,
    5: 114,
    6: 73,
  });

  const galleryItems = [
    {
      id: 1,
      title: 'Sacred Temple Entrance',
      category: 'Traditional',
      src: '/images/temple_door.jpg',
    },
    {
      id: 2,
      title: 'The Eternal Union',
      category: 'Pre-Wedding',
      src: '/images/couple.jpg',
    },
    {
      id: 3,
      title: 'The Radiant Bride',
      category: 'Traditional',
      src: '/images/bride.jpg',
    },
    {
      id: 4,
      title: 'Dignified Groom',
      category: 'Traditional',
      src: '/images/groom.jpg',
    },
    {
      id: 5,
      title: 'Luxury Stage & Mandap Decor',
      category: 'Moments',
      src: '/images/wedding_services_decor.jpg',
    },
    {
      id: 6,
      title: 'Palace Grounds Entrance',
      category: 'Pre-Wedding',
      src: '/images/wedding_gate_bg.jpg',
    },
  ];

  const categories = ['All', 'Traditional', 'Pre-Wedding', 'Moments'];

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === selectedCategory);

  const toggleLike = (id, e) => {
    e.stopPropagation();
    setLikes((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
  };

  return (
    <section id="gallery" className="py-20 px-4 bg-[#FFF4F7] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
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
              Memories &amp; Moments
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
            Photo Gallery
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-cinzel text-xs sm:text-sm font-semibold tracking-wider transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A] shadow-md scale-105'
                  : 'bg-[#FFE8EF] text-[#5A2638] hover:bg-[#D85C83] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PROPERLY ARRANGED UNIFORM GRID (3 Columns x 2 Rows) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setActiveImage(item)}
                className="relative h-72 sm:h-80 rounded-3xl overflow-hidden cursor-pointer group bg-[#5A2638] shadow-xl border-2 border-[#D4AF6A]/40 hover:border-[#D85C83] transition-all duration-500"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                  loading="lazy"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#5A2638] via-[#5A2638]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                  <span className="font-cinzel text-xs text-[#F5E0B3] font-bold uppercase tracking-wider block mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-cormorant italic text-lg sm:text-xl text-white font-bold mb-3">
                    {item.title}
                  </h4>

                  <div className="flex items-center justify-between pt-3 border-t border-white/20">
                    <button
                      onClick={(e) => toggleLike(item.id, e)}
                      className="flex items-center gap-1.5 text-xs text-pink-200 hover:text-white transition-colors"
                    >
                      <Heart className="w-4 h-4 fill-[#D85C83] text-[#D85C83]" />
                      <span>{likes[item.id] || 0} Likes</span>
                    </button>

                    <div className="p-2 rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white hover:text-[#5A2638] transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Fullscreen Modal */}
        <AnimatePresence>
          {activeImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              <div className="relative max-w-4xl max-h-[90vh] w-full flex flex-col items-center">
                <button
                  onClick={() => setActiveImage(null)}
                  className="absolute -top-12 right-0 text-white hover:text-[#D85C83] p-2 bg-white/10 rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="relative w-full h-[70vh] rounded-2xl overflow-hidden border-2 border-[#D4AF6A]">
                  <Image
                    src={activeImage.src}
                    alt={activeImage.title}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>

                <div className="mt-4 text-center text-white">
                  <h3 className="font-cinzel text-2xl font-bold">{activeImage.title}</h3>
                  <span className="font-sans text-xs text-pink-300 uppercase tracking-widest">{activeImage.category}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
