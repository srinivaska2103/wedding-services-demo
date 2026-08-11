'use client';

import { MessageSquareText } from 'lucide-react';

export default function WhatsAppCTA() {
  const openWhatsApp = () => {
    window.open('https://wa.me/918946029205?text=Hello%20Royal%20Vivah%20Team!%20I%20would%20like%20to%20enquire%20about%20wedding%20planning%20services.', '_blank');
  };

  return (
    <div className="fixed bottom-24 right-6 z-40">
      <button
        onClick={openWhatsApp}
        aria-label="Chat With Our Wedding Expert"
        className="group relative flex items-center justify-center p-3.5 sm:px-5 sm:py-3 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-white"
      >
        <MessageSquareText className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
        <span className="hidden sm:inline font-sans text-xs font-bold tracking-wider uppercase ml-2.5">
          Chat With Our Expert
        </span>
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 animate-ping" />
      </button>
    </div>
  );
}
