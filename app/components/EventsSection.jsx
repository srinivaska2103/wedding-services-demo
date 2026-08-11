'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles, Download, Heart } from 'lucide-react';

export default function EventsSection() {
  const events = [
    {
      id: 'engagement',
      title: 'Nischayathartham (Engagement)',
      date: 'Friday, Nov 27, 2026',
      time: '04:30 PM - 07:00 PM',
      venue: 'The Grand Ballroom, Leela Palace',
      location: 'Bengaluru, Karnataka',
      dressCode: 'Traditional South Indian Silks & Ethnic Formal',
      description: 'Formal announcement of the matrimonial alliance with holy rituals, floral exchange, and traditional feast.',
    },
    {
      id: 'mehendi',
      title: 'Mehendi & Nalangu Ceremony',
      date: 'Friday, Nov 27, 2026',
      time: '07:30 PM Onwards',
      venue: 'Royal Garden Lawns, Leela Palace',
      location: 'Bengaluru, Karnataka',
      dressCode: 'Vibrant Floral Pink, Yellow & Festive Attire',
      description: 'An evening filled with intricate henna art, turmeric auspicious bath games, laughter, and acoustic Carnatic melodies.',
    },
    {
      id: 'sangeet',
      title: 'Sangeet & Celebration Night',
      date: 'Friday, Nov 27, 2026',
      time: '09:00 PM Onwards',
      venue: 'The Royal Terrace, Leela Palace',
      location: 'Bengaluru, Karnataka',
      dressCode: 'Glitz, Glamour & Indo-Western Elegant Wear',
      description: 'Dance performances by family & friends, live musical troupe, DJ beats, and gourmet dinner spread.',
    },
    {
      id: 'muhurtham',
      title: 'Sacred Kalyanam (Muhurtham)',
      date: 'Saturday, Nov 28, 2026',
      time: '09:30 AM - 11:45 AM',
      venue: 'The Sacred Temple Mandapam, Leela Palace',
      location: 'Bengaluru, Karnataka',
      dressCode: 'Traditional South Indian Kanjivaram Silk Saree / Dhoti',
      description: 'The divine Mangalya Dharanam ritual, Kanyadaanam, and Saptapadi around the holy fire amidst Vedic chants.',
    },
    {
      id: 'reception',
      title: 'Grand Wedding Reception',
      date: 'Saturday, Nov 28, 2026',
      time: '07:00 PM Onwards',
      venue: 'Grand Lotus Convention Center',
      location: 'Bengaluru, Karnataka',
      dressCode: 'Luxury Royal Formal & Evening Couture',
      description: 'A grand celebration with live musical ensemble, photo opportunities with the newlyweds, and an exquisite banquet.',
    },
  ];

  const addToCalendar = (evt) => {
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Ananya & Vikram Wedding//EN
BEGIN:VEVENT
SUMMARY:${evt.title} - Ananya & Vikram
DESCRIPTION:${evt.description} (Dress code: ${evt.dressCode})
LOCATION:${evt.venue}, ${evt.location}
DTSTART:20261128T040000Z
DTEND:20261128T080000Z
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${evt.id}_Ananya_Vikram.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="events" className="py-20 px-4 bg-[#FFE8EF]/30 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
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
              Festivities &amp; Rituals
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
            Wedding Ceremonies
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D85C83] to-transparent mx-auto mt-4" />
        </div>

        {/* Events Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((evt, idx) => (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`p-6 sm:p-8 rounded-3xl bg-[#FFF4F7] border border-[#D4AF6A]/40 shadow-lg hover:shadow-2xl hover:border-[#D85C83] transition-all duration-300 flex flex-col justify-between group ${
                evt.id === 'muhurtham' ? 'md:col-span-2 lg:col-span-1 border-2 border-[#D85C83]/70 bg-gradient-to-b from-[#FFF4F7] to-[#FFE8EF]' : ''
              }`}
            >
              <div>
                {/* Event Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#FFE8EF] text-[#D85C83] text-[11px] font-sans font-bold uppercase tracking-widest border border-[#B76E79]/30">
                    Event 0{idx + 1}
                  </span>
                  {evt.id === 'muhurtham' && (
                    <span className="px-3 py-1 rounded-full bg-[#5A2638] text-[#D4AF6A] text-[10px] font-cinzel font-bold uppercase tracking-wider">
                      ★ Main Muhurtham ★
                    </span>
                  )}
                </div>

                <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-[#5A2638] mb-3 group-hover:text-[#D85C83] transition-colors">
                  {evt.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-[#5A2638]/80 leading-relaxed mb-6">
                  {evt.description}
                </p>

                {/* Details List */}
                <div className="space-y-2.5 text-xs sm:text-sm font-sans text-[#5A2638] mb-6 pt-4 border-t border-[#B76E79]/20">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-[#D85C83] shrink-0" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#D85C83] shrink-0" />
                    <span>{evt.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#D85C83] shrink-0" />
                    <span>{evt.venue}, {evt.location}</span>
                  </div>
                  <div className="pt-2 text-xs text-[#B76E79] font-medium italic">
                    👔 Attire: {evt.dressCode}
                  </div>
                </div>
              </div>

              {/* Add to Calendar Button */}
              <button
                onClick={() => addToCalendar(evt)}
                className="w-full py-3 rounded-xl bg-[#5A2638] text-[#D4AF6A] font-cinzel font-bold text-xs uppercase tracking-widest border border-[#D4AF6A]/50 hover:bg-[#D85C83] hover:text-white hover:border-[#D85C83] transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Add to Calendar</span>
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
