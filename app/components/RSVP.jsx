'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Send, CheckCircle2, User, Mail, Phone, Users, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function RSVP() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    guests: '1',
    attendance: 'accept',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);

      // Trigger celebratory golden & pink confetti burst
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D85C83', '#D4AF6A', '#FFE8EF', '#5A2638'],
        });
      } catch (err) {
        // Fallback if canvas-confetti canvas isn't available
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="rsvp" className="py-20 px-4 bg-[#FFF4F7] relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        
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
              Kindly Respond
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
            RSVP Attendance
          </motion.h2>
          <p className="font-cormorant italic text-base sm:text-xl text-[#B76E79] mt-2">
            Please confirm your presence by November 10, 2026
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
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Full Name */}
                <div>
                  <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-[#B76E79] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Ramesh Krishnan"
                      className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border ${
                        errors.fullName ? 'border-red-500' : 'border-[#B76E79]/30'
                      } focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638] transition-colors`}
                    />
                  </div>
                  {errors.fullName && (
                    <span className="text-xs text-red-600 mt-1 block font-sans">{errors.fullName}</span>
                  )}
                </div>

                {/* Email & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-5 h-5 text-[#B76E79] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ramesh@example.com"
                        className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border ${
                          errors.email ? 'border-red-500' : 'border-[#B76E79]/30'
                        } focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638] transition-colors`}
                      />
                    </div>
                    {errors.email && (
                      <span className="text-xs text-red-600 mt-1 block font-sans">{errors.email}</span>
                    )}
                  </div>

                  <div>
                    <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-5 h-5 text-[#B76E79] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border ${
                          errors.phone ? 'border-red-500' : 'border-[#B76E79]/30'
                        } focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638] transition-colors`}
                      />
                    </div>
                    {errors.phone && (
                      <span className="text-xs text-red-600 mt-1 block font-sans">{errors.phone}</span>
                    )}
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                    Number of Guests
                  </label>
                  <div className="relative">
                    <Users className="w-5 h-5 text-[#B76E79] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-[#B76E79]/30 focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638] transition-colors appearance-none"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5+ Family Members</option>
                    </select>
                  </div>
                </div>

                {/* Attendance Options */}
                <div>
                  <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-3">
                    Will You Attend? *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.attendance === 'accept'
                          ? 'border-[#D85C83] bg-white shadow-md'
                          : 'border-[#B76E79]/20 bg-white/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value="accept"
                        checked={formData.attendance === 'accept'}
                        onChange={handleChange}
                        className="accent-[#D85C83] w-4 h-4"
                      />
                      <span className="font-cinzel text-xs font-bold text-[#5A2638]">
                        Joyfully Accept 💐
                      </span>
                    </label>

                    <label
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.attendance === 'decline'
                          ? 'border-[#D85C83] bg-white shadow-md'
                          : 'border-[#B76E79]/20 bg-white/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attendance"
                        value="decline"
                        checked={formData.attendance === 'decline'}
                        onChange={handleChange}
                        className="accent-[#D85C83] w-4 h-4"
                      />
                      <span className="font-cinzel text-xs font-bold text-[#5A2638]">
                        Regretfully Decline 🙏
                      </span>
                    </label>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-cinzel text-xs font-bold uppercase tracking-wider text-[#5A2638] mb-2">
                    Warm Message for the Couple
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-5 h-5 text-[#B76E79] absolute left-3.5 top-4" />
                    <textarea
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your prayers & blessings..."
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-[#B76E79]/30 focus:outline-none focus:border-[#D85C83] text-sm text-[#5A2638] transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#D85C83] text-white font-cinzel font-bold text-sm uppercase tracking-widest border border-[#B76E79] shadow-xl hover:bg-[#5A2638] hover:border-[#D4AF6A] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Confirm Attendance</span>
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-full bg-[#5A2638] text-[#D4AF6A] border-4 border-[#D4AF6A] flex items-center justify-center mb-6 shadow-xl animate-bounce">
                  <Heart className="w-10 h-10 fill-[#D85C83] text-[#D85C83]" />
                </div>

                <h3 className="font-cinzel text-3xl font-bold text-[#5A2638] mb-2">
                  Thank You, {formData.fullName}!
                </h3>

                <p className="font-cormorant italic text-lg text-[#B76E79] max-w-md mx-auto mb-6">
                  {formData.attendance === 'accept'
                    ? 'Your RSVP has been joyfully recorded. We eagerly await your presence to grace our sacred wedding!'
                    : 'Your blessings have been received with deep love and gratitude. You will be missed!'}
                </p>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      guests: '1',
                      attendance: 'accept',
                      message: '',
                    });
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#FFE8EF] text-[#5A2638] font-cinzel text-xs font-bold uppercase tracking-wider border border-[#D4AF6A] hover:bg-[#D4AF6A] transition-colors"
                >
                  Submit Another Response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
