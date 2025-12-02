export interface SimulationMetrics {
  units: number;
  novaRentPerUnit: number;
  partnerProfitPerUnit: number;
  totalClientRent: number;
  totalNovaRent: number;
  totalPartnerProfit: number;
  currentTierName: string;
}

export interface ChartDataPoint {
  units: number;
  partnerProfit: number;
  novaRent: number;
  tierChange?: boolean;
}

export interface PricingConfig {
  GPS_SALE_PRICE: number;
  CLIENT_RENTAL_PRICE: number;
  TIER_1: {
    LIMIT: number;
    NOVA_RENT: number;
  };
  TIER_2: {
    LIMIT: number;
    NOVA_RENT: number;
  };
  TIER_3: {
    NOVA_RENT: number;
  };
}
