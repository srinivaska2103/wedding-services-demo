'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How early should we book our wedding services?',
      a: 'We recommend booking 6 to 9 months in advance, especially for popular South Indian wedding dates (subha muhurtham days) to secure prime venues, decorators, and caterers.',
    },
    {
      q: 'Do you provide complete end-to-end wedding planning?',
      a: 'Yes! We offer full 360-degree wedding management including venue selection, lotus & rose mandap decor, 4K film photography, banana leaf catering, and guest hospitality.',
    },
    {
      q: 'Can we customize our wedding packages?',
      a: 'Absolutely. Every family has unique traditions. You can pick and choose specific services from our decor, catering, and entertainment portfolios to fit your exact budget.',
    },
    {
      q: 'Do you handle destination weddings across South India?',
      a: 'Yes, we manage destination weddings in Madurai, Chennai, Coimbatore, Bengaluru, Trichy, Thanjavur, Kovalam, and Mahabalipuram resorts.',
    },
    {
      q: 'Do you provide photography and videography services?',
      a: 'Yes, our in-house team specializes in cinematic 4K wedding films, traditional photography, live streaming for NRI relatives, and drone aerial coverage.',
    },
    {
      q: 'Can you work with our own preferred vendors?',
      a: 'Yes! We gladly collaborate with your family caterers or ancestral priests while taking care of venue logistics, decor, and operational coordination.',
    },
    {
      q: 'Do you provide authentic traditional catering?',
      a: 'Yes, we partner with legendary South Indian master chefs to serve traditional 14-to-21 item banana leaf Kalyanam feasts alongside modern gourmet dessert counters.',
    },
    {
      q: 'How does the initial booking process work?',
      a: 'After you submit your enquiry, our senior wedding specialist connects with you within 24 hours for a complimentary consultation and personalized cost estimate.',
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 bg-[#FFE8EF]/30 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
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
              Got Questions?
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
            Frequently Asked Questions
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl bg-[#FFF4F7] border border-[#D4AF6A]/40 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-cinzel font-bold text-sm sm:text-base text-[#5A2638] hover:text-[#D85C83] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-[#D85C83] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-5 pb-5 pt-0 font-sans text-xs sm:text-sm text-[#5A2638]/80 leading-relaxed border-t border-[#B76E79]/10 mt-1"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
