'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronUp, Mail, Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() && /\S+@\S+\.\S+/.test(email)) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Estimator', href: '#estimator' },
    { name: 'Packages', href: '#packages' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const serviceLinks = [
    { name: 'Wedding Planning', href: '#services' },
    { name: 'Mandap Decoration', href: '#services' },
    { name: '4K Photography', href: '#services' },
    { name: 'Bridal Makeup', href: '#services' },
    { name: 'Gourmet Catering', href: '#services' },
    { name: 'Live Entertainment', href: '#services' },
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
        </svg>
      ),
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#2A0F19] text-[#FFE8EF] py-16 px-4 relative overflow-hidden border-t-2 border-[#D4AF6A]">
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#5A2638] via-[#2A0F19] to-[#14060C] opacity-90 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Top Back-to-Top Button */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top of page"
          className="w-12 h-12 rounded-full bg-[#5A2638] text-[#D4AF6A] border-2 border-[#D4AF6A] flex items-center justify-center mb-12 hover:bg-[#D85C83] hover:text-white hover:border-[#D85C83] transition-all shadow-xl -mt-22 group pointer-events-auto"
        >
          <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        </button>

        {/* FOOTER 4-COLUMN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 w-full mb-16 text-left">
          
          {/* COLUMN 1: BRAND NAME & SOCIAL MEDIA */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#5A2638] flex items-center justify-center border border-[#D4AF6A]">
                <Heart className="w-5 h-5 text-[#D85C83] fill-[#D85C83]" />
              </div>
              <div>
                <h3 className="font-cinzel text-2xl font-bold tracking-widest text-[#FFE8EF]">
                  VIVAH
                </h3>
                <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#D4AF6A] font-semibold block -mt-1">
                  Wedding Services
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-[#FFE8EF]/80 leading-relaxed pt-2">
              Creating unforgettable luxury wedding celebrations filled with love, elegance, traditional mandap decor, and lifetime memories.
            </p>

            {/* Social Media Links */}
            <div className="pt-3">
              <span className="font-cinzel text-xs font-bold uppercase tracking-wider text-[#D4AF6A] block mb-3">
                Follow Our Journey
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow VIVAH on ${s.name}`}
                    className="w-9 h-9 rounded-full bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A]/40 flex items-center justify-center hover:bg-[#D85C83] hover:text-white hover:border-[#D85C83] transition-all shadow-md group"
                  >
                    {s.svg}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 2: QUICK NAVIGATION LINKS */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-widest text-[#D4AF6A] border-b border-[#D4AF6A]/30 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 font-sans text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-[#FFE8EF]/80 hover:text-[#D85C83] transition-colors flex items-center gap-1.5"
                  >
                    <span>➔</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICES */}
          <div className="space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-widest text-[#D4AF6A] border-b border-[#D4AF6A]/30 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2 font-sans text-xs">
              {serviceLinks.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    onClick={(e) => scrollToSection(e, s.href)}
                    className="text-[#FFE8EF]/80 hover:text-[#D85C83] transition-colors flex items-center gap-1.5"
                  >
                    <span>✦</span>
                    <span>{s.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: NEWSLETTER SUBSCRIPTION */}
          <div className="space-y-4">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-widest text-[#D4AF6A] border-b border-[#D4AF6A]/30 pb-2">
              Wedding Journal
            </h4>
            <p className="font-sans text-xs text-[#FFE8EF]/80 leading-relaxed">
              Subscribe to receive wedding planning tips, real wedding inspirations, and exclusive package offers.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#D4AF6A] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#5A2638] text-white border border-[#D4AF6A]/40 text-xs focus:outline-none focus:border-[#D85C83] placeholder:text-pink-200/50"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#D85C83] text-white font-cinzel text-xs font-bold uppercase tracking-wider hover:bg-[#5A2638] hover:border hover:border-[#D4AF6A] transition-colors flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Subscribe</span>
                </button>
              </form>
            ) : (
              <div className="p-3 rounded-xl bg-[#5A2638] border border-[#D4AF6A] text-center space-y-1">
                <div className="flex items-center justify-center gap-1 text-[#D4AF6A] font-cinzel text-xs font-bold uppercase">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Subscribed!</span>
                </div>
                <p className="font-sans text-[11px] text-[#FFE8EF]/80">
                  Thank you for subscribing to VIVAH Wedding Journal ❤️
                </p>
              </div>
            )}
          </div>

        </div>

        {/* Decorative Divider */}
        <div className="flex items-center justify-center gap-3 my-4 text-[#D4AF6A] w-full">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF6A]/40 to-transparent" />
          <Heart className="w-4 h-4 text-[#D85C83] fill-[#D85C83]" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D4AF6A]/40 to-transparent" />
        </div>

        {/* Copyright & Bottom Bar */}
        <div className="text-xs font-sans text-[#FFE8EF]/60 pt-4 w-full flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>&copy; 2026 VIVAH Wedding Services. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-[#D85C83] fill-[#D85C83]" /> for sacred wedding celebrations
          </span>
        </div>

      </div>
    </footer>
  );
}
