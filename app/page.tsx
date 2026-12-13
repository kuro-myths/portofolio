'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
      <Header />

      {/* Main Content */}
      <main>
        <Hero />
        <Projects />
        <Skills />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
