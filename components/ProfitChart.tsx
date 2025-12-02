import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, ReferenceDot } from 'recharts';
import { calculateMetrics } from '../utils/calculations';
import { ChartDataPoint } from '../types';
import { usePricing } from '../context/PricingContext';

interface ProfitChartProps {
  currentUnits: number;
}

export const ProfitChart: React.FC<ProfitChartProps> = ({ currentUnits }) => {
  const { pricing } = usePricing();

  // Generate data points for the chart
  const data: ChartDataPoint[] = [];
  const maxUnits = Math.max(100, currentUnits + 20); // Dynamic range

  // Decide step size based on range to keep chart performant but smooth
  const step = maxUnits > 200 ? 5 : maxUnits > 100 ? 2 : 1;
  let limit = maxUnits;

  // Ensure we show at least the next tier jump if close
  if (currentUnits <= pricing.TIER_1.LIMIT) {
      limit = pricing.TIER_2.LIMIT + 10;
  } else if (currentUnits <= pricing.TIER_2.LIMIT) {
      limit = Math.max(limit, pricing.TIER_2.LIMIT + 20);
  }

  for (let i = 0; i <= limit; i++) {
    // Only add points according to step, but ALWAYS add points for tier changes and current value
    if (i > 0 && i % step !== 0 && i !== pricing.TIER_1.LIMIT && i !== pricing.TIER_2.LIMIT && i !== currentUnits) continue;

    const m = calculateMetrics(i, pricing);
    data.push({
      units: i,
      partnerProfit: m.totalPartnerProfit,
      novaRent: m.totalNovaRent,
      tierChange: i === pricing.TIER_1.LIMIT || i === pricing.TIER_2.LIMIT
    });
  }

  // Calculate reference points
  const tier1Metrics = calculateMetrics(pricing.TIER_1.LIMIT, pricing);
  const tier2Metrics = calculateMetrics(pricing.TIER_2.LIMIT, pricing);
  const currentMetrics = calculateMetrics(currentUnits, pricing);

  const profitTier1 = pricing.CLIENT_RENTAL_PRICE - pricing.TIER_1.NOVA_RENT;
  const profitTier2 = pricing.CLIENT_RENTAL_PRICE - pricing.TIER_2.NOVA_RENT;
  const profitTier3 = pricing.CLIENT_RENTAL_PRICE - pricing.TIER_3.NOVA_RENT;

  const activeTier = currentUnits <= pricing.TIER_1.LIMIT ? 1 : currentUnits <= pricing.TIER_2.LIMIT ? 2 : 3;
  const nextProfit = activeTier === 1 ? profitTier2 : activeTier === 2 ? profitTier3 : profitTier3;

  return (
    <div className="bg-white p-4 md:p-6 rounded-3xl shadow-xl border border-slate-100 h-[320px] md:h-[400px] flex flex-col relative overflow-hidden">
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
           <h3 className="text-lg font-bold text-slate-800">Proyección de Crecimiento</h3>
           <p className="text-sm text-slate-500">Curva de rentabilidad acumulada</p>
        </div>
        <div className="text-right hidden sm:block">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Próximo Salto</div>
            <div className="text-lg font-bold text-emerald-500">+${(nextProfit - (activeTier === 1 ? profitTier1 : activeTier === 2 ? profitTier2 : profitTier3))} / unidad</div>
        </div>
      </div>

      <div className="flex-grow w-full -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
                dataKey="units"
                axisLine={false}
                tickLine={false}
                tick={{fill: '#94a3b8', fontSize: 12}}
                type="number"
                domain={[0, 'dataMax']}
            />
            <YAxis 
                hide={true} // Hide Y Axis for cleaner look on mobile
            />
            <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Utilidad Mensual']}
                labelFormatter={(label) => `${label} Unidades`}
            />
            
            {/* Tier Threshold Lines */}
            <ReferenceLine x={pricing.TIER_1.LIMIT} stroke="#94a3b8" strokeWidth={2} strokeDasharray="3 3" />
            <ReferenceLine x={pricing.TIER_2.LIMIT} stroke="#3b82f6" strokeWidth={2} strokeDasharray="3 3" />

            {/* Labels for Tiers - Custom Content is tricky in Recharts, using simplistic approach */}
            <ReferenceDot x={pricing.TIER_1.LIMIT} y={tier1Metrics.totalPartnerProfit} r={4} fill="#fff" stroke="#94a3b8" strokeWidth={2} />
            <ReferenceDot x={pricing.TIER_2.LIMIT} y={tier2Metrics.totalPartnerProfit} r={4} fill="#fff" stroke="#3b82f6" strokeWidth={2} />
            
            {/* Current Position Dot - The fix requested by user */}
            <ReferenceDot 
                x={currentUnits} 
                y={currentMetrics.totalPartnerProfit} 
                r={6}
                fill="#10b981"
                stroke="#fff"
                strokeWidth={3}
                isFront={true}
            />

            <Area
                type="monotone"
                dataKey="partnerProfit"
                stroke="#10b981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorProfit)"
                animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="flex justify-center gap-6 mt-2 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-400"></span> Nivel 1 (1-{pricing.TIER_1.LIMIT})
          </div>
          <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span> Nivel 2 ({pricing.TIER_1.LIMIT + 1}-{pricing.TIER_2.LIMIT})
          </div>
          <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Nivel 3 ({pricing.TIER_2.LIMIT}+)
          </div>
      </div>
    </div>
  );
};
