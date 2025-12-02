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
