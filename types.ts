export interface SimulationMetrics {
  units: number;
  satechRentPerUnit: number;
  partnerProfitPerUnit: number;
  totalClientRent: number;
  totalSatechRent: number;
  totalPartnerProfit: number;
  currentTierName: string;
}

export interface ChartDataPoint {
  units: number;
  partnerProfit: number;
  satechRent: number;
  tierChange?: boolean;
}

export interface PricingConfig {
  GPS_SALE_PRICE: number;
  CLIENT_RENTAL_PRICE: number;
  TIER_1: {
    LIMIT: number;
    SATECH_RENT: number;
  };
  TIER_2: {
    LIMIT: number;
    SATECH_RENT: number;
  };
  TIER_3: {
    SATECH_RENT: number;
  };
}
