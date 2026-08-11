'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Copy, Check, Sparkles, Calendar, Clock } from 'lucide-react';

export default function VenueSection() {
  const [copied, setCopied] = useState(false);

  const venueAddress = "The Royal Leela Palace, 23 Airport Road, Kodihalli, Bengaluru, Karnataka 560008, India";

  const handleCopy = () => {
    navigator.clipboard.writeText(venueAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="venue" className="py-20 px-4 bg-[#FFE8EF]/40 relative overflow-hidden">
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
              Location &amp; Map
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
            Wedding Venue
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Venue Card Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 p-8 rounded-3xl bg-[#FFF4F7] border border-[#D4AF6A]/50 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 text-[#D85C83] mb-4">
                <MapPin className="w-6 h-6 shrink-0" />
                <span className="font-cinzel text-sm uppercase tracking-widest font-bold">
                  The Sacred Palace
                </span>
              </div>

              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#5A2638] mb-3">
                THE ROYAL LEELA PALACE
              </h3>

              <p className="font-sans text-sm text-[#5A2638]/80 leading-relaxed mb-6">
                {venueAddress}
              </p>

              <div className="space-y-3 pt-4 border-t border-[#B76E79]/20 text-xs sm:text-sm font-sans text-[#5A2638] mb-8">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#D85C83]" />
                  <span>Saturday, November 28, 2026</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#D85C83]" />
                  <span>09:30 AM IST (Muhurtham)</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://maps.google.com/?q=The+Leela+Palace+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-4 rounded-xl bg-[#5A2638] text-[#D4AF6A] font-cinzel font-bold text-xs uppercase tracking-wider border border-[#D4AF6A] hover:bg-[#D85C83] hover:text-white transition-all text-center flex items-center justify-center gap-2 shadow-md"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <button
                onClick={handleCopy}
                className="py-3.5 px-4 rounded-xl bg-[#FFE8EF] text-[#5A2638] font-cinzel font-bold text-xs uppercase tracking-wider border border-[#B76E79]/40 hover:bg-[#D4AF6A] hover:text-[#5A2638] transition-all flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy Address'}</span>
              </button>
            </div>
          </motion.div>

          {/* Interactive Google Map Frame */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 h-96 lg:h-auto rounded-3xl overflow-hidden border-2 border-[#D4AF6A]/60 shadow-xl relative min-h-[350px]"
          >
            <iframe
              title="Leela Palace Bengaluru Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.001692758838!2d77.64627137593288!3d12.97174621500366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae141df3c15377%3A0xe54d909403d16aa2!2sThe%20Leela%20Palace%20Bengaluru!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
