'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, Award, Users, Heart, ShieldCheck, CalendarCheck, Sparkle, HeartHandshake, CheckCircle2 } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Weddings Crafted', value: '150+', icon: Award },
    { label: 'Years Experience', value: '8+', icon: CalendarCheck },
    { label: 'Wedding Experts', value: '50+', icon: Users },
    { label: 'Happy Couples', value: '98%', icon: Heart },
  ];

  const features = [
    { icon: CalendarCheck, title: 'Personalized Planning', desc: 'Custom tailored themes reflecting your family traditions, taste, and personal story.' },
    { icon: Award, title: 'Trusted Professionals', desc: 'Handpicked master decorators, top photographers, and legendary South Indian caterers.' },
    { icon: Sparkle, title: 'Uncompromising Quality', desc: 'Fresh floral imports, pristine silk drapes, and high-definition production technology.' },
    { icon: CheckCircle2, title: 'Attention To Detail', desc: 'From muhurtham rituals to guest welcome kits, every second is meticulously orchestrated.' },
    { icon: HeartHandshake, title: 'Stress-Free Coordination', desc: 'Dedicated senior event directors so you can savor your wedding days without worry.' },
    { icon: ShieldCheck, title: 'Transparent Packages', desc: 'Clear contracts with zero hidden charges or last-minute vendor surprises.' },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-[#FFE8EF]/40 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Why Choose Us Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Image Banner */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FFF4F7] group"
          >
            <Image
              src="/images/wedding_gate_bg.jpg"
              alt="Luxury Wedding Planning Team"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#5A2638]/90 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="font-cinzel text-xs text-[#F5E0B3] font-bold uppercase tracking-widest block mb-1">
                ✦ Our Ethos ✦
              </span>
              <p className="font-cormorant italic text-lg sm:text-xl text-pink-100">
                "We don't just plan weddings. We create sacred lifetime experiences."
              </p>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 text-[#D4AF6A] mb-2">
              <Sparkles className="w-4 h-4" />
              <span className="font-cinzel text-xs uppercase tracking-[0.2em] font-bold">
                Why Choose Us
              </span>
            </div>

            <h2 className="font-cinzel text-3xl sm:text-5xl font-bold text-[#5A2638] mb-6 leading-tight">
              More Than A Wedding.<br />A Memory For A Lifetime.
            </h2>

            {/* Features with Professional Lucide Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((f) => {
                const IconComp = f.icon;
                return (
                  <div key={f.title} className="p-5 rounded-2xl bg-[#FFF4F7] border border-[#D4AF6A]/30 shadow-sm flex items-start gap-3.5 hover:shadow-md transition-shadow">
                    <div className="p-2.5 rounded-xl bg-[#5A2638] text-[#D4AF6A] shrink-0 border border-[#D4AF6A]/40">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-cinzel text-sm font-bold text-[#5A2638] mb-1">
                        {f.title}
                      </h3>
                      <p className="font-sans text-xs text-[#5A2638]/80 leading-relaxed">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* Company Stats Counters with Professional Vector Icons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-3xl bg-[#5A2638] text-white border-2 border-[#D4AF6A] shadow-2xl text-center">
          {stats.map((st, idx) => {
            const IconComp = st.icon;
            return (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-white/5 border border-[#D4AF6A]/20"
              >
                <div className="w-10 h-10 rounded-full bg-[#FFE8EF]/10 flex items-center justify-center text-[#D4AF6A] mb-3 border border-[#D4AF6A]/30">
                  <IconComp className="w-5 h-5" />
                </div>
                <span className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#D4AF6A] block mb-1">
                  {st.value}
                </span>
                <span className="font-sans text-xs uppercase tracking-wider text-[#FFE8EF]/80 font-medium">
                  {st.label}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
