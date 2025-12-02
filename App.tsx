import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Simulator } from './components/Simulator';
import { Footer } from './components/Footer';
import { PricingProvider } from './context/PricingContext';

function App() {
  const scrollToSimulator = () => {
    const element = document.getElementById('simulator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <PricingProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Hero onStartSimulation={scrollToSimulator} />
          <Simulator />
        </main>
        <Footer />
      </div>
    </PricingProvider>
  );
}

export default App;