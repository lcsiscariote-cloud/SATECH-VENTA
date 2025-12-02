import { SimulationMetrics, PricingConfig } from './types';

export const calculateMetrics = (units: number, pricing: PricingConfig): SimulationMetrics => {
  const safeUnits = Math.max(0, Math.floor(units));
  let novaRentPerUnit = 0;
  let currentTierName = '';

  // Logic:
  // 1-30 units: Cost 350 (Tier 1)
  // 31-50 units: Cost 330 (Tier 2)
  // 51+ units: Cost 300 (Tier 3)

  if (safeUnits === 0) {
     return {
        units: 0,
        novaRentPerUnit: pricing.TIER_1.NOVA_RENT,
        partnerProfitPerUnit: pricing.CLIENT_RENTAL_PRICE - pricing.TIER_1.NOVA_RENT,
        totalClientRent: 0,
        totalNovaRent: 0,
        totalPartnerProfit: 0,
        currentTierName: 'Inicial'
     };
  }

  if (safeUnits <= pricing.TIER_1.LIMIT) {
    novaRentPerUnit = pricing.TIER_1.NOVA_RENT;
    currentTierName = 'Nivel Inicial';
  } else if (safeUnits <= pricing.TIER_2.LIMIT) {
    novaRentPerUnit = pricing.TIER_2.NOVA_RENT;
    currentTierName = 'Nivel Intermedio';
  } else {
    novaRentPerUnit = pricing.TIER_3.NOVA_RENT;
    currentTierName = 'Nivel Avanzado';
  }

  const partnerProfitPerUnit = pricing.CLIENT_RENTAL_PRICE - novaRentPerUnit;

  return {
    units: safeUnits,
    novaRentPerUnit,
    partnerProfitPerUnit,
    totalClientRent: safeUnits * pricing.CLIENT_RENTAL_PRICE,
    totalNovaRent: safeUnits * novaRentPerUnit,
    totalPartnerProfit: safeUnits * partnerProfitPerUnit,
    currentTierName,
  };
};

export const getNextTierInfo = (units: number, pricing: PricingConfig) => {
  if (units < pricing.TIER_1.LIMIT) {
    return {
      nextLimit: pricing.TIER_1.LIMIT + 1,
      unitsNeeded: (pricing.TIER_1.LIMIT + 1) - units,
      nextProfit: pricing.CLIENT_RENTAL_PRICE - pricing.TIER_2.NOVA_RENT, // Profit at next level
      currentProfit: pricing.CLIENT_RENTAL_PRICE - pricing.TIER_1.NOVA_RENT
    };
  } else if (units < pricing.TIER_2.LIMIT) {
    return {
      nextLimit: pricing.TIER_2.LIMIT + 1,
      unitsNeeded: (pricing.TIER_2.LIMIT + 1) - units,
      nextProfit: pricing.CLIENT_RENTAL_PRICE - pricing.TIER_3.NOVA_RENT,
      currentProfit: pricing.CLIENT_RENTAL_PRICE - pricing.TIER_2.NOVA_RENT
    };
  }
  return null; // Max tier reached
};
