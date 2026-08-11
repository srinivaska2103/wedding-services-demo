'use client';

import Navbar from '../components/Navbar';
import Packages from '../components/Packages';
import BudgetEstimator from '../components/BudgetEstimator';
import FAQ from '../components/FAQ';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import FloatingPetals from '../components/FloatingPetals';
import FloatingHearts from '../components/FloatingHearts';
import WhatsAppCTA from '../components/WhatsAppCTA';

export default function PackagesPage() {
  return (
    <main className="min-h-screen bg-[#FFF4F7] text-[#5A2638]">
      <FloatingPetals />
      <FloatingHearts />
      <WhatsAppCTA />
      <Navbar />
      <div className="pt-20">
        <Packages />
        <BudgetEstimator />
        <FAQ />
        <ContactForm />
      </div>
      <Footer />
    </main>
  );
}
