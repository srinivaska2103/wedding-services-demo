'use client';

import Navbar from '../components/Navbar';
import About from '../components/About';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import FloatingPetals from '../components/FloatingPetals';
import FloatingHearts from '../components/FloatingHearts';
import WhatsAppCTA from '../components/WhatsAppCTA';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FFF4F7] text-[#5A2638]">
      <FloatingPetals />
      <FloatingHearts />
      <WhatsAppCTA />
      <Navbar />
      <div className="pt-20">
        <About />
        <Process />
        <Testimonials />
        <ContactForm />
      </div>
      <Footer />
    </main>
  );
}
