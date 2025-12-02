import React, { createContext, useState, useEffect, useContext } from 'react';
import { PricingConfig } from '../types';

export const DEFAULT_PRICING: PricingConfig = {
  GPS_SALE_PRICE: 3500,
  CLIENT_RENTAL_PRICE: 400,
  TIER_1: {
    LIMIT: 30,
    SATECH_RENT: 350,
  },
  TIER_2: {
    LIMIT: 50,
    SATECH_RENT: 330,
  },
  TIER_3: {
    SATECH_RENT: 300,
  },
};

interface PricingContextType {
  pricing: PricingConfig;
  updatePricing: (newPricing: PricingConfig) => void;
  resetPricing: () => void;
}

const PricingContext = createContext<PricingContextType | undefined>(undefined);

export const PricingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pricing, setPricing] = useState<PricingConfig>(DEFAULT_PRICING);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedPricing = localStorage.getItem('satech_pricing_config_v1');
    if (savedPricing) {
      try {
        setPricing(JSON.parse(savedPricing));
      } catch (e) {
        console.error('Failed to parse pricing config from localStorage', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('satech_pricing_config_v1', JSON.stringify(pricing));
    }
  }, [pricing, isLoaded]);

  const updatePricing = (newPricing: PricingConfig) => {
    setPricing(newPricing);
  };

  const resetPricing = () => {
    setPricing(DEFAULT_PRICING);
  };

  return (
    <PricingContext.Provider value={{ pricing, updatePricing, resetPricing }}>
      {children}
    </PricingContext.Provider>
  );
};

export const usePricing = () => {
  const context = useContext(PricingContext);
  if (context === undefined) {
    throw new Error('usePricing must be used within a PricingProvider');
  }
  return context;
};
