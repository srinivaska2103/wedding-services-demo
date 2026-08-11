'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Countdown() {
  // Target wedding date: Nov 28, 2026 09:30:00 IST
  const targetDate = new Date('2026-11-28T09:30:00+05:30').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const timeUnits = [
    { label: 'Days', value: String(timeLeft.days).padStart(3, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-6">
        <h3 className="font-cormorant text-xl sm:text-2xl italic tracking-wider text-[#B76E79]">
          Counting Down To Forever
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
        {timeUnits.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className="relative group p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-[#FFE8EF] to-[#FFF4F7] border border-[#D4AF6A]/40 shadow-lg text-center overflow-hidden hover:border-[#D85C83] transition-colors duration-300"
          >
            {/* Subtle Top Gold Bar */}
            <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent" />

            <div className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold text-[#5A2638] tracking-wider drop-shadow-sm">
              {item.value}
            </div>

            <div className="font-sans text-xs sm:text-sm uppercase tracking-widest text-[#D85C83] font-semibold mt-2">
              {item.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
