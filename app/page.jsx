'use client';

import { useState } from 'react';
import WeddingGateIntro from './components/WeddingGateIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickStats from './components/QuickStats';
import Services from './components/Services';
import FeaturedWeddings from './components/FeaturedWeddings';
import About from './components/About';
import Packages from './components/Packages';
import BudgetEstimator from './components/BudgetEstimator';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Destinations from './components/Destinations';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import FloatingPetals from './components/FloatingPetals';
import FloatingHearts from './components/FloatingHearts';
import WhatsAppCTA from './components/WhatsAppCTA';
import MusicToggle from './components/MusicToggle';

export default function Home() {
  const [introSeen, setIntroSeen] = useState(false);

  const handleReplayIntro = () => {
    setIntroSeen(false);
  };

  return (
    <main className="relative min-h-screen bg-[#FFF4F7] text-[#5A2638] overflow-hidden selection:bg-[#D85C83] selection:text-white">
      
      {/* 3D Interactive Cinematic Opening Gate Experience */}
      {!introSeen && (
        <WeddingGateIntro onComplete={() => setIntroSeen(true)} />
      )}

      {/* Main Luxury Wedding Services Platform */}
      <div className={`transition-opacity duration-1000 ${introSeen ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Ambient Overlays */}
        <FloatingPetals />
        <FloatingHearts />
        <WhatsAppCTA />
        <MusicToggle />

        {/* Navbar */}
        <Navbar onReplayIntro={handleReplayIntro} />

        {/* Hero Section */}
        <Hero />

        {/* Interactive Quick Stats Banner (Right Below Hero) */}
        <QuickStats />

        {/* Services Explorer */}
        <Services />

        {/* Featured Wedding Stories */}
        <FeaturedWeddings />

        {/* Why Choose Us & Company Ethos */}
        <About />

        {/* Wedding Packages */}
        <Packages />

        {/* Interactive Budget Estimator */}
        <BudgetEstimator />

        {/* 4-Step Process Timeline */}
        <Process />

        {/* Couple Reviews & Testimonials */}
        <Testimonials />

        {/* Photo Gallery & Lightbox */}
        <Gallery />

        {/* Wedding Destinations */}
        <Destinations />

        {/* FAQ Accordion */}
        <FAQ />

        {/* Contact / Wedding Enquiry Engine */}
        <ContactForm />

        {/* Footer */}
        <Footer />
        
      </div>
    </main>
  );
}
