'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 16 : 30;
    const colors = ['#D85C83', '#E8A0B8', '#C98A9F', '#B76E79', '#D4AF6A'];

    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 98,
      size: Math.random() * 16 + 14, // 14px to 30px
      duration: Math.random() * 8 + 10, // 10s to 18s rise
      delay: Math.random() * 8,
      sway: (Math.random() - 0.5) * 100,
      maxOpacity: Math.random() * 0.4 + 0.25,
      color: colors[i % colors.length],
      rotate: (Math.random() - 0.5) * 45,
    }));
    setHearts(generated);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{
            y: '108vh',
            x: `${h.x}vw`,
            scale: 0.6,
            rotate: h.rotate,
            opacity: 0,
          }}
          animate={{
            y: '-10vh',
            x: `calc(${h.x}vw + ${h.sway}px)`,
            scale: [0.6, 1.1, 1],
            rotate: h.rotate + 90,
            opacity: [0, h.maxOpacity, h.maxOpacity, 0],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: 'easeInOut',
          }}
          className="absolute"
          style={{
            color: h.color,
            fontSize: `${h.size}px`,
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="filter drop-shadow-[0_2px_8px_rgba(216,92,131,0.3)] opacity-80"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
