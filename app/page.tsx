'use client';

import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Process from '@/components/Process';
import PortfolioGallery from '@/components/PortfolioGallery';
import DigitalServices from '@/components/DigitalServices';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Process />
      <PortfolioGallery />
      <DigitalServices />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
