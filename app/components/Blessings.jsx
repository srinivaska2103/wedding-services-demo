'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Send, Quote } from 'lucide-react';

export default function Blessings() {
  const [wishes, setWishes] = useState([
    {
      id: 1,
      name: 'Grandmother Smt. Saraswathi',
      relation: 'Family Elder',
      message: 'May Lord Sri Rama and Seetha Devi shower eternal prosperity, affection, and health upon your sacred marriage.',
    },
    {
      id: 2,
      name: 'Karthik & Deepa',
      relation: 'Cousins & Friends',
      message: 'May your journey together be filled with endless laughter, filter coffee mornings, and joyful adventures!',
    },
    {
      id: 3,
      name: 'Dr. Subramaniam Iyer',
      relation: 'Family Friend',
      message: 'Wishing Ananya and Vikram a divine wedded life anchored in trust, mutual respect, and infinite happiness.',
    },
    {
      id: 4,
      name: 'Priya Venkat',
      relation: 'Sister of the Groom',
      message: 'Super excited to welcome Ananya into our family! Can’t wait for all the celebrations and happy memories ahead.',
    },
  ]);

  const [newBlessing, setNewBlessing] = useState({ name: '', relation: '', message: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddWish = (e) => {
    e.preventDefault();
    if (newBlessing.name.trim() && newBlessing.message.trim()) {
      setWishes([
        {
          id: Date.now(),
          name: newBlessing.name,
          relation: newBlessing.relation || 'Well-wisher',
          message: newBlessing.message,
        },
        ...wishes,
      ]);
      setNewBlessing({ name: '', relation: '', message: '' });
      setShowAddForm(false);
    }
  };

  return (
    <section id="blessings" className="py-20 px-4 bg-[#FFE8EF]/30 relative overflow-hidden">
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
              Guest Wishbook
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
            Your Blessings Mean Everything
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Add Blessing Action Toggle */}
        <div className="text-center mb-10">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-6 py-3 rounded-full bg-[#5A2638] text-[#D4AF6A] font-cinzel font-bold text-xs uppercase tracking-widest border border-[#D4AF6A] hover:bg-[#D85C83] hover:text-white transition-all shadow-md"
          >
            {showAddForm ? 'Close Blessing Form' : '✦ Leave Your Blessings ✦'}
          </button>
        </div>

        {/* Add Blessing Form Drawer */}
        {showAddForm && (
          <motion.form
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleAddWish}
            className="max-w-xl mx-auto mb-12 p-6 rounded-2xl bg-[#FFF4F7] border border-[#D85C83]/50 shadow-xl space-y-4"
          >
            <div>
              <label className="block font-cinzel text-xs font-bold text-[#5A2638] mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={newBlessing.name}
                onChange={(e) => setNewBlessing({ ...newBlessing, name: e.target.value })}
                placeholder="e.g. Smt. Meenakshi"
                className="w-full px-4 py-2.5 rounded-lg border border-[#B76E79]/30 text-sm text-[#5A2638] focus:outline-none focus:border-[#D85C83]"
              />
            </div>

            <div>
              <label className="block font-cinzel text-xs font-bold text-[#5A2638] mb-1">Relationship / Title</label>
              <input
                type="text"
                value={newBlessing.relation}
                onChange={(e) => setNewBlessing({ ...newBlessing, relation: e.target.value })}
                placeholder="e.g. Family Friend"
                className="w-full px-4 py-2.5 rounded-lg border border-[#B76E79]/30 text-sm text-[#5A2638] focus:outline-none focus:border-[#D85C83]"
              />
            </div>

            <div>
              <label className="block font-cinzel text-xs font-bold text-[#5A2638] mb-1">Your Blessing *</label>
              <textarea
                required
                rows="3"
                value={newBlessing.message}
                onChange={(e) => setNewBlessing({ ...newBlessing, message: e.target.value })}
                placeholder="Write your prayers and warm wishes..."
                className="w-full px-4 py-2.5 rounded-lg border border-[#B76E79]/30 text-sm text-[#5A2638] focus:outline-none focus:border-[#D85C83] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#D85C83] text-white font-cinzel text-xs font-bold uppercase tracking-wider shadow-md hover:bg-[#5A2638] transition-colors"
            >
              Post Blessing
            </button>
          </motion.form>
        )}

        {/* Wishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wishes.map((wish, idx) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-3xl bg-[#FFF4F7] border border-[#D4AF6A]/30 shadow-lg relative flex flex-col justify-between group hover:border-[#D85C83] transition-colors"
            >
              <Quote className="w-8 h-8 text-[#E8A0B8]/60 absolute top-4 right-6" />

              <div>
                <p className="font-cormorant italic text-base sm:text-lg text-[#5A2638] leading-relaxed mb-6 relative z-10">
                  "{wish.message}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#B76E79]/20">
                <div>
                  <h4 className="font-cinzel text-sm font-bold text-[#5A2638]">{wish.name}</h4>
                  <span className="font-sans text-xs text-[#B76E79] font-medium">{wish.relation}</span>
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
