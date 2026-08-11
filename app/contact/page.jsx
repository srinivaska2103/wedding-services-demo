'use client';

import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import Destinations from '../components/Destinations';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import FloatingPetals from '../components/FloatingPetals';
import FloatingHearts from '../components/FloatingHearts';
import WhatsAppCTA from '../components/WhatsAppCTA';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FFF4F7] text-[#5A2638]">
      <FloatingPetals />
      <FloatingHearts />
      <WhatsAppCTA />
      <Navbar />
      <div className="pt-20">
        <ContactForm />
        <Destinations />
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}
