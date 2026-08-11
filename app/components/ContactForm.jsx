'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, Heart, User, Phone, Mail, Calendar, MapPin, Users, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    partnerName: '',
    phone: '',
    email: '',
    weddingDate: '',
    location: '',
    guests: '300',
    budget: '₹5L - ₹10L',
    services: ['Planning', 'Decoration'],
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableServices = [
    'Planning', 'Decoration', 'Photography', 'Makeup', 'Catering', 'Entertainment', 'Invitations', 'Mehendi', 'Transport'
  ];

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Invalid email address';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D85C83', '#D4AF6A', '#FFE8EF', '#5A2638'],
        });
      } catch (err) {}
    }
  };

  const handleCheckboxChange = (service) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      if (exists) {
        return { ...prev, services: prev.services.filter((s) => s !== service) };
      } else {
        return { ...prev, services: [...prev.services, service] };
      }
    });
  };

  return (
    <section id="contact" className="py-20 px-4 bg-[#FFF4F7] relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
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
              Start Planning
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
            Let's Create Your Perfect Wedding
          </motion.h2>
          <p className="font-cormorant italic text-base sm:text-xl text-[#B76E79] mt-2">
            Send us your event vision and our wedding specialist will connect within 24 hours
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-6 sm:p-10 rounded-3xl bg-[#FFE8EF]/60 border border-[#D4AF6A]/50 shadow-2xl backdrop-blur-md relative"
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Ananya Ramaswamy"
                      className={`w-full px-4 py-3 rounded-xl bg-white border ${errors.fullName ? 'border-red-500' : 'border-[#B76E79]/30'} focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638]`}
                    />
                    {errors.fullName && <span className="text-xs text-red-600 mt-1 block font-sans">{errors.fullName}</span>}
                  </div>

                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Partner's Name
                    </label>
                    <input
                      type="text"
                      value={formData.partnerName}
                      onChange={(e) => setFormData({ ...formData, partnerName: e.target.value })}
                      placeholder="e.g. Vikram Krishnan"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#B76E79]/30 focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638]"
                    />
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98400 12345"
                      className={`w-full px-4 py-3 rounded-xl bg-white border ${errors.phone ? 'border-red-500' : 'border-[#B76E79]/30'} focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638]`}
                    />
                    {errors.phone && <span className="text-xs text-red-600 mt-1 block font-sans">{errors.phone}</span>}
                  </div>

                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ananya@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white border ${errors.email ? 'border-red-500' : 'border-[#B76E79]/30'} focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638]`}
                    />
                    {errors.email && <span className="text-xs text-red-600 mt-1 block font-sans">{errors.email}</span>}
                  </div>
                </div>

                {/* Event Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Tentative Wedding Date
                    </label>
                    <input
                      type="date"
                      value={formData.weddingDate}
                      onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#B76E79]/30 focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638]"
                    />
                  </div>

                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Location / City
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Madurai / Chennai"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#B76E79]/30 focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638]"
                    />
                  </div>

                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Estimated Guests
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#B76E79]/30 focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638]"
                    >
                      <option value="100-250">100 - 250 Guests</option>
                      <option value="250-500">250 - 500 Guests</option>
                      <option value="500-1000">500 - 1000 Guests</option>
                      <option value="1000+">1000+ Guests</option>
                    </select>
                  </div>
                </div>

                {/* Services Checkboxes */}
                <div>
                  <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-3">
                    Services Required
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {availableServices.map((s) => {
                      const isSelected = formData.services.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => handleCheckboxChange(s)}
                          className={`px-3.5 py-1.5 rounded-full font-cinzel text-xs font-semibold tracking-wider transition-all ${
                            isSelected
                              ? 'bg-[#5A2638] text-[#D4AF6A] border border-[#D4AF6A]'
                              : 'bg-white text-[#5A2638] border border-[#B76E79]/20 hover:border-[#D85C83]'
                          }`}
                        >
                          {isSelected ? `✓ ${s}` : `+ ${s}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                    Your Wedding Vision &amp; Notes
                  </label>
                  <textarea
                    rows="3"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your preferred themes, budget range, or special requests..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#B76E79]/30 focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638] resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#D85C83] text-white font-cinzel font-bold text-sm uppercase tracking-widest border border-[#B76E79] shadow-xl hover:bg-[#5A2638] hover:border-[#D4AF6A] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Wedding Enquiry</span>
                </button>

              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-full bg-[#5A2638] text-[#D4AF6A] border-4 border-[#D4AF6A] flex items-center justify-center mb-6 shadow-xl animate-bounce">
                  <Heart className="w-10 h-10 fill-[#D85C83] text-[#D85C83]" />
                </div>

                <h3 className="font-cinzel text-3xl font-bold text-[#5A2638] mb-2">
                  Thank You ❤️
                </h3>

                <p className="font-cormorant italic text-lg text-[#B76E79] max-w-md mx-auto mb-6">
                  We've received your wedding enquiry. Our wedding specialist will contact you soon.
                </p>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#FFE8EF] text-[#5A2638] font-cinzel text-xs font-bold uppercase tracking-wider border border-[#D4AF6A] hover:bg-[#D4AF6A] transition-colors"
                >
                  Send Another Enquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
