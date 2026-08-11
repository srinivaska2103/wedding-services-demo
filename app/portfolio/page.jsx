'use client';

import Navbar from '../components/Navbar';
import FeaturedWeddings from '../components/FeaturedWeddings';
import Gallery from '../components/Gallery';
import Destinations from '../components/Destinations';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import FloatingPetals from '../components/FloatingPetals';
import FloatingHearts from '../components/FloatingHearts';
import WhatsAppCTA from '../components/WhatsAppCTA';

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#FFF4F7] text-[#5A2638]">
      <FloatingPetals />
      <FloatingHearts />
      <WhatsAppCTA />
      <Navbar />
      <div className="pt-20">
        <FeaturedWeddings />
        <Gallery />
        <Destinations />
        <ContactForm />
      </div>
      <Footer />
    </main>
  );
}
