'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, Sparkles, UserCheck } from 'lucide-react';

export default function Contact() {
  const contacts = [
    {
      role: 'Bride Family Liaison',
      name: 'Shri. Ramaswamy Sundaram',
      phone: '+91 98400 12345',
      email: 'ramaswamy@ananyavikram.com',
    },
    {
      role: 'Groom Family Liaison',
      name: 'Shri. Krishnan Venkat',
      phone: '+91 98410 67890',
      email: 'krishnan@ananyavikram.com',
    },
    {
      role: 'Wedding Hospitality Helpdesk',
      name: 'The Leela Concierge Desk',
      phone: '+91 80 2521 1234',
      email: 'hospitality@ananyavikram.com',
    },
  ];

  return (
    <section id="contact" className="py-16 px-4 bg-[#FFF4F7] relative border-t border-[#B76E79]/20">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-[#D4AF6A] mb-2"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-cinzel text-xs uppercase tracking-[0.2em] font-bold">
              Need Assistance?
            </span>
            <Sparkles className="w-4 h-4" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-cinzel text-2xl sm:text-4xl font-bold text-[#5A2638]"
          >
            Wedding Contacts &amp; Helpdesk
          </motion.h2>
        </div>

        {/* Contacts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contacts.map((c, idx) => (
            <motion.div
              key={c.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-[#FFE8EF]/50 border border-[#D4AF6A]/30 shadow-md text-center flex flex-col items-center justify-between"
            >
              <div>
                <span className="px-3 py-1 rounded-full bg-[#5A2638] text-[#D4AF6A] text-[10px] font-cinzel font-bold uppercase tracking-wider block mb-3">
                  {c.role}
                </span>

                <h3 className="font-cinzel text-lg font-bold text-[#5A2638] mb-4">
                  {c.name}
                </h3>
              </div>

              <div className="space-y-2 text-xs font-sans text-[#5A2638]">
                <a
                  href={`tel:${c.phone}`}
                  className="flex items-center justify-center gap-2 hover:text-[#D85C83] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D85C83]" />
                  <span>{c.phone}</span>
                </a>
                <a
                  href={`mailto:${c.email}`}
                  className="flex items-center justify-center gap-2 hover:text-[#D85C83] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D85C83]" />
                  <span>{c.email}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
