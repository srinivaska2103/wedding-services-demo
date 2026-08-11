'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Sparkles, Check, ArrowRight, Users, Building, Flower2, Camera, Utensils, Music } from 'lucide-react';

export default function BudgetEstimator() {
  const [guests, setGuests] = useState(300);
  const [venueType, setVenueType] = useState('heritage');
  const [decorLevel, setDecorLevel] = useState('premium');
  const [photography, setPhotography] = useState('cinematic');
  const [catering, setCatering] = useState('bananaLeaf');
  const [entertainment, setEntertainment] = useState('ensemble');

  // Calculation Logic
  const calculateBudget = () => {
    let basePerGuest = 800; // catering base cost

    if (catering === 'bananaLeaf') basePerGuest = 850;
    if (catering === 'multiCuisine') basePerGuest = 1400;
    if (catering === 'royalGourmet') basePerGuest = 2200;

    let venueCost = 150000;
    if (venueType === 'heritage') venueCost = 250000;
    if (venueType === 'palace') venueCost = 650000;
    if (venueType === 'resort') venueCost = 450000;

    let decorCost = 150000;
    if (decorLevel === 'premium') decorCost = 350000;
    if (decorLevel === 'royal') decorCost = 850000;

    let photoCost = 120000;
    if (photography === 'cinematic') photoCost = 250000;
    if (photography === 'royalDrone') photoCost = 480000;

    let entertainmentCost = 50000;
    if (entertainment === 'ensemble') entertainmentCost = 120000;
    if (entertainment === 'fusionDJ') entertainmentCost = 220000;

    const cateringTotal = guests * basePerGuest;
    const grandTotal = venueCost + decorCost + photoCost + cateringTotal + entertainmentCost;

    return grandTotal;
  };

  const estimatedTotal = calculateBudget();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleQuoteClick = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="estimator" className="py-20 px-4 bg-[#FFE8EF]/40 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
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
              Transparent Planning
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
            Let's Estimate Your Wedding
          </motion.h2>
          <p className="font-cormorant italic text-base sm:text-xl text-[#B76E79] mt-2">
            Customize options to calculate your estimated wedding investment instantly
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Interactive Estimator Tool Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#FFF4F7] border border-[#D4AF6A]/40 shadow-xl space-y-6">
            
            {/* Guest Count Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#D85C83]" />
                  <span>Number of Guests: {guests}</span>
                </label>
              </div>
              <input
                type="range"
                min="100"
                max="1500"
                step="50"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-2 bg-[#FFE8EF] rounded-lg appearance-none cursor-pointer accent-[#D85C83]"
              />
              <div className="flex justify-between text-[11px] text-[#B76E79] font-sans mt-1">
                <span>100 Guests</span>
                <span>500 Guests</span>
                <span>1500+ Guests</span>
              </div>
            </div>

            {/* Venue Type Selection */}
            <div>
              <label className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] flex items-center gap-2 mb-2">
                <Building className="w-4 h-4 text-[#D85C83]" />
                <span>Venue Type</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'heritage', label: 'Heritage Mandap' },
                  { id: 'palace', label: 'Luxury Palace' },
                  { id: 'resort', label: 'Beach Resort' },
                ].map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVenueType(v.id)}
                    className={`py-2.5 px-3 rounded-xl font-sans text-xs font-semibold transition-all ${
                      venueType === v.id
                        ? 'bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A] shadow-md'
                        : 'bg-white text-[#5A2638] border border-[#B76E79]/20 hover:border-[#D85C83]'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Decoration Level */}
            <div>
              <label className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] flex items-center gap-2 mb-2">
                <Flower2 className="w-4 h-4 text-[#D85C83]" />
                <span>Decoration Styling</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'classic', label: 'Classic Floral' },
                  { id: 'premium', label: 'Royal Mandap' },
                  { id: 'royal', label: 'Luxury Masterpiece' },
                ].map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDecorLevel(d.id)}
                    className={`py-2.5 px-3 rounded-xl font-sans text-xs font-semibold transition-all ${
                      decorLevel === d.id
                        ? 'bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A] shadow-md'
                        : 'bg-white text-[#5A2638] border border-[#B76E79]/20 hover:border-[#D85C83]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Photography & Film */}
            <div>
              <label className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] flex items-center gap-2 mb-2">
                <Camera className="w-4 h-4 text-[#D85C83]" />
                <span>Photography &amp; Films</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'standard', label: 'Standard HD' },
                  { id: 'cinematic', label: 'Cinematic 4K' },
                  { id: 'royalDrone', label: 'Drone & Teaser' },
                ].map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPhotography(p.id)}
                    className={`py-2.5 px-3 rounded-xl font-sans text-xs font-semibold transition-all ${
                      photography === p.id
                        ? 'bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A] shadow-md'
                        : 'bg-white text-[#5A2638] border border-[#B76E79]/20 hover:border-[#D85C83]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Catering Menu */}
            <div>
              <label className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] flex items-center gap-2 mb-2">
                <Utensils className="w-4 h-4 text-[#D85C83]" />
                <span>Catering Experience</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'bananaLeaf', label: 'Traditional Leaf Feast' },
                  { id: 'multiCuisine', label: 'Gourmet Buffet' },
                  { id: 'royalGourmet', label: 'Royal Fine Dining' },
                ].map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCatering(c.id)}
                    className={`py-2.5 px-3 rounded-xl font-sans text-xs font-semibold transition-all ${
                      catering === c.id
                        ? 'bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A] shadow-md'
                        : 'bg-white text-[#5A2638] border border-[#B76E79]/20 hover:border-[#D85C83]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Live Estimate Result Display */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-[#5A2638] text-white border-2 border-[#D4AF6A] shadow-2xl flex flex-col justify-between h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D85C83]/20 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 text-[#D4AF6A] mb-4">
                <Calculator className="w-5 h-5" />
                <span className="font-cinzel text-xs font-bold uppercase tracking-widest">
                  Live Budget Summary
                </span>
              </div>

              <span className="font-cormorant italic text-sm text-[#E8A0B8]">Estimated Investment</span>
              <div className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5E0B3] my-3 drop-shadow-md">
                {formatCurrency(estimatedTotal)}
              </div>
              <p className="font-sans text-xs text-[#FFE8EF]/80 leading-relaxed mb-6">
                * Estimated price including venue coordination, mandap decor, photography, catering for {guests} guests, and event management.
              </p>

              <div className="space-y-2 text-xs font-sans border-t border-[#D4AF6A]/30 pt-4 mb-6">
                <div className="flex items-center justify-between text-[#FFE8EF]">
                  <span>Venue &amp; Logistics:</span>
                  <span className="font-semibold text-[#D4AF6A]">Included</span>
                </div>
                <div className="flex items-center justify-between text-[#FFE8EF]">
                  <span>Decor &amp; Floral Mandap:</span>
                  <span className="font-semibold text-[#D4AF6A]">Included</span>
                </div>
                <div className="flex items-center justify-between text-[#FFE8EF]">
                  <span>Catering ({guests} Guests):</span>
                  <span className="font-semibold text-[#D4AF6A]">Included</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleQuoteClick}
              className="w-full py-4 rounded-full bg-[#D85C83] text-white font-cinzel font-bold text-xs uppercase tracking-widest border border-[#B76E79] shadow-xl hover:bg-white hover:text-[#5A2638] transition-all flex items-center justify-center gap-2 group"
            >
              <span>Get My Custom Quote</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
