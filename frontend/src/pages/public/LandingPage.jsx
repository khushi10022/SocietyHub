import React from 'react';
import LandingNav from '../../components/landing/LandingNav';
import Hero from '../../components/landing/Hero';
import Features from '../../components/landing/Features';
import { HowItWorks, Stats, WhyChooseUs } from '../../components/landing/MidSections';
import { Testimonials, Pricing, FAQ, Contact, Footer } from '../../components/landing/EndSections';

export default function LandingPage() {
  return (
    <div>
      <LandingNav />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
