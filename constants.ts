import { SimulationMetrics } from './types';

export const PRICING = {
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

export const calculateMetrics = (units: number): SimulationMetrics => {
  const safeUnits = Math.max(0, Math.floor(units));
  let satechRentPerUnit = 0;
  let currentTierName = '';
  
  // Logic: 
  // 1-30 units: Cost 350
  // 31-50 units: Cost 330
  // 51+ units: Cost 300

  if (safeUnits === 0) {
     return {
        units: 0,
        satechRentPerUnit: PRICING.TIER_1.SATECH_RENT,
        partnerProfitPerUnit: PRICING.CLIENT_RENTAL_PRICE - PRICING.TIER_1.SATECH_RENT,
        totalClientRent: 0,
        totalSatechRent: 0,
        totalPartnerProfit: 0,
        currentTierName: 'Inicial'
     };
  }

  if (safeUnits <= PRICING.TIER_1.LIMIT) {
    satechRentPerUnit = PRICING.TIER_1.SATECH_RENT;
    currentTierName = 'Nivel Inicial';
  } else if (safeUnits <= PRICING.TIER_2.LIMIT) {
    satechRentPerUnit = PRICING.TIER_2.SATECH_RENT;
    currentTierName = 'Nivel Intermedio';
  } else {
    satechRentPerUnit = PRICING.TIER_3.SATECH_RENT;
    currentTierName = 'Nivel Avanzado';
  }

  const partnerProfitPerUnit = PRICING.CLIENT_RENTAL_PRICE - satechRentPerUnit;

  return {
    units: safeUnits,
    satechRentPerUnit,
    partnerProfitPerUnit,
    totalClientRent: safeUnits * PRICING.CLIENT_RENTAL_PRICE,
    totalSatechRent: safeUnits * satechRentPerUnit,
    totalPartnerProfit: safeUnits * partnerProfitPerUnit,
    currentTierName,
  };
};

export const getNextTierInfo = (units: number) => {
  if (units < PRICING.TIER_1.LIMIT) {
    return {
      nextLimit: PRICING.TIER_1.LIMIT + 1,
      unitsNeeded: (PRICING.TIER_1.LIMIT + 1) - units,
      nextProfit: PRICING.CLIENT_RENTAL_PRICE - PRICING.TIER_2.SATECH_RENT, // Profit at next level
      currentProfit: PRICING.CLIENT_RENTAL_PRICE - PRICING.TIER_1.SATECH_RENT
    };
  } else if (units < PRICING.TIER_2.LIMIT) {
    return {
      nextLimit: PRICING.TIER_2.LIMIT + 1,
      unitsNeeded: (PRICING.TIER_2.LIMIT + 1) - units,
      nextProfit: PRICING.CLIENT_RENTAL_PRICE - PRICING.TIER_3.SATECH_RENT,
      currentProfit: PRICING.CLIENT_RENTAL_PRICE - PRICING.TIER_2.SATECH_RENT
    };
  }
  return null; // Max tier reached
};