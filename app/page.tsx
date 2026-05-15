'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Dashboard from '@/components/Dashboard';
import Destaque from '@/components/Destaque';
import Lideranca from '@/components/Lideranca';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="w-full bg-gray-950 text-white">
      {/* Header Navigation */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Dashboard Functions */}
      <Dashboard />

      {/* Destaque Section */}
      <Destaque />

      {/* Liderança Section */}
      <Lideranca />

      {/* Footer */}
      <Footer />
    </main>
  );
}
