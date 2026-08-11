'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Estimator', href: '#estimator' },
    { name: 'Packages', href: '#packages' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#FFF4F7]/95 backdrop-blur-md shadow-md border-b border-[#B76E79]/30 py-3'
          : 'bg-gradient-to-b from-[#2A0F19]/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo - Short Brand Name */}
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, '#hero')}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-full bg-[#5A2638] flex items-center justify-center border border-[#D4AF6A] group-hover:scale-110 transition-transform">
            <Heart className="w-4 h-4 text-[#D85C83] fill-[#D85C83]" />
          </div>
          <div className="flex flex-col">
            <span className={`font-cinzel text-xl font-bold tracking-widest transition-colors ${isScrolled ? 'text-[#5A2638]' : 'text-white'}`}>
              VIVAH
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-[#D4AF6A] font-semibold -mt-1">
              Wedding Services
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`font-sans text-xs lg:text-sm font-semibold tracking-wider uppercase transition-colors duration-300 ${
                isScrolled ? 'text-[#5A2638] hover:text-[#D85C83]' : 'text-white/90 hover:text-[#D4AF6A]'
              }`}
            >
              {link.name}
            </a>
          ))}

          {/* Primary CTA: Enquiry Now */}
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="px-6 py-2.5 rounded-full bg-[#D85C83] text-white font-cinzel text-xs uppercase tracking-widest font-bold border border-[#B76E79] hover:bg-[#5A2638] hover:border-[#D4AF6A] transition-all shadow-md"
          >
            Enquiry Now
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg bg-[#FFE8EF] text-[#5A2638] border border-[#B76E79]/40"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#FFF4F7]/95 backdrop-blur-xl border-b border-[#B76E79]/30 px-6 py-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="font-cinzel text-base tracking-wider font-semibold text-[#5A2638] hover:text-[#D85C83] py-1 border-b border-[#B76E79]/10"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="mt-2 text-center py-3 rounded-full bg-[#D85C83] text-white font-cinzel text-sm uppercase tracking-widest font-bold shadow-md"
              >
                Enquiry Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
