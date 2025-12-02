import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Label,
  ReferenceArea,
  ReferenceDot
} from 'recharts';
import { calculateMetrics, PRICING } from '../constants';
import { ChartDataPoint } from '../types';

interface ProfitChartProps {
  currentUnits: number;
}

const PulsingDot = (props: any) => {
  const { cx, cy, stroke, fill } = props;
  if (!cx || !cy) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r="5" fill={fill} stroke="white" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="15" stroke={stroke} strokeWidth="2" fill="none" opacity="0.5">
        <animate attributeName="r" from="5" to="30" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" from="0.6" to="0" dur="1.5s" repeatCount="indefinite" />
      </circle>
    </g>
  );
};

export const ProfitChart: React.FC<ProfitChartProps> = ({ currentUnits }) => {
  const data = useMemo(() => {
    const chartData: ChartDataPoint[] = [];
    
    // Improved Logic:
    // We want the chart to feel "full" but still show where you are going.
    // If unit count is low (<30), we show up to ~65 to show the first big jump.
    // If unit count is higher, we just add a 15-20% buffer so the graph doesn't have 50% white space.
    let limit;
    if (currentUnits <= PRICING.TIER_1.LIMIT) {
        limit = PRICING.TIER_2.LIMIT + 10; // Show past Tier 2 to entice growth
    } else if (currentUnits <= PRICING.TIER_2.LIMIT) {
        limit = 85; // Show well into Tier 3
    } else {
        // As we grow, the "future" doesn't need to be huge, just enough to see trend
        limit = Math.ceil(currentUnits * 1.15); 
    }
    
    // Ensure we don't accidentally cut off the view if calculateMetrics has edge cases
    limit = Math.max(limit, currentUnits + 5);

    for (let i = 0; i <= limit; i++) {
        let step = 1;
        // Optimization for large datasets
        if (limit > 200) step = 5;
        if (limit > 1000) step = 20;

        if (i > 0 && i % step !== 0 && i !== PRICING.TIER_1.LIMIT && i !== PRICING.TIER_2.LIMIT) continue;

        const u = i === 0 ? 1 : i; 
        const metrics = calculateMetrics(u);
        
        chartData.push({
            units: u,
            partnerProfit: metrics.totalPartnerProfit,
            satechRent: metrics.totalSatechRent,
            tierChange: u === PRICING.TIER_1.LIMIT || u === PRICING.TIER_2.LIMIT
        });
    }
    
    // Ensure critical points are present for sharp rendering
    [PRICING.TIER_1.LIMIT, PRICING.TIER_2.LIMIT].forEach(tierLimit => {
        if (tierLimit < limit && !chartData.find(d => d.units === tierLimit)) {
             const metrics = calculateMetrics(tierLimit);
             chartData.push({
                units: tierLimit,
                partnerProfit: metrics.totalPartnerProfit,
                satechRent: metrics.totalSatechRent,
                tierChange: true
             });
        }
    });
    
    return chartData.sort((a, b) => a.units - b.units);
  }, [currentUnits]);

  // Calculate Reference positions
  const tier1Metrics = calculateMetrics(PRICING.TIER_1.LIMIT);
  const tier2Metrics = calculateMetrics(PRICING.TIER_2.LIMIT);
  const currentMetrics = calculateMetrics(currentUnits);

  const profitTier1 = PRICING.CLIENT_RENTAL_PRICE - PRICING.TIER_1.SATECH_RENT;
  const profitTier2 = PRICING.CLIENT_RENTAL_PRICE - PRICING.TIER_2.SATECH_RENT;
  const profitTier3 = PRICING.CLIENT_RENTAL_PRICE - PRICING.TIER_3.SATECH_RENT;

  const activeTier = currentUnits <= PRICING.TIER_1.LIMIT ? 1 : currentUnits <= PRICING.TIER_2.LIMIT ? 2 : 3;

  return (
    <div className="h-[500px] w-full bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-900/5">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
            <h3 className="text-lg font-bold text-slate-800">Proyección de Crecimiento</h3>
            <p className="text-sm text-slate-500">Visualiza el aumento de utilidad en cada zona.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${activeTier === 1 ? 'bg-slate-100 border-slate-300 opacity-100 scale-105' : 'bg-slate-50 border-slate-100 opacity-50'}`}>
                <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                <span className="text-slate-700 font-medium">Zona 1: ${profitTier1}/u</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${activeTier === 2 ? 'bg-blue-100 border-blue-300 opacity-100 scale-105' : 'bg-blue-50 border-blue-50 opacity-50'}`}>
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span className="text-blue-700 font-medium">Zona 2: ${profitTier2}/u</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${activeTier === 3 ? 'bg-emerald-100 border-emerald-300 opacity-100 scale-105' : 'bg-emerald-50 border-emerald-50 opacity-50'}`}>
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                <span className="text-emerald-700 font-bold">Zona 3: ${profitTier3}/u</span>
            </div>
        </div>
      </div>

      <div className="flex-grow min-h-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 20, right: 30, left: 10, bottom: 0 }} 
          >
            <defs>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#059669" stopOpacity={0.5}/>
                <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            
            <XAxis 
              dataKey="units" 
              stroke="#94a3b8" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              type="number"
              domain={[0, 'dataMax']} 
              tickCount={8}
            />
            
            <YAxis 
              stroke="#94a3b8" 
              fontSize={12}
              tickFormatter={(value) => `$${value >= 1000 ? (value/1000).toFixed(0) + 'k' : value}`}
              tickLine={false}
              axisLine={false}
              width={55}
            />
            
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                borderRadius: '12px', 
                border: '1px solid #1e293b', 
                color: '#fff',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' 
              }}
              itemStyle={{ color: '#fff', fontSize: '13px', padding: '2px 0' }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, 'Ganancia Mensual']}
              labelFormatter={(label) => `Con ${label} Unidades`}
              cursor={{ stroke: '#64748b', strokeWidth: 1, strokeDasharray: '4 4' }}
              animationDuration={200}
            />

            {/* ZONED BACKGROUNDS */}
            <ReferenceArea 
                x1={0} 
                x2={PRICING.TIER_1.LIMIT} 
                fill="#cbd5e1" 
                fillOpacity={activeTier === 1 ? 0.4 : 0.1} 
            >
                <Label value="INICIAL" position="insideTop" offset={20} fill="#64748b" fontSize={11} fontWeight="bold" />
            </ReferenceArea>
            
            <ReferenceArea 
                x1={PRICING.TIER_1.LIMIT} 
                x2={PRICING.TIER_2.LIMIT} 
                fill="#bfdbfe" 
                fillOpacity={activeTier === 2 ? 0.5 : 0.15} 
            >
                 <Label value="INTERMEDIO" position="insideTop" offset={20} fill="#3b82f6" fontSize={11} fontWeight="bold" />
            </ReferenceArea>
            
            <ReferenceArea 
                x1={PRICING.TIER_2.LIMIT} 
                x2="dataMax"
                fill="#a7f3d0" 
                fillOpacity={activeTier === 3 ? 0.4 : 0.15} 
            >
                 <Label value="AVANZADO" position="insideTop" offset={20} fill="#059669" fontSize={11} fontWeight="bold" />
            </ReferenceArea>

            {/* Vertical Tier Boundaries - More Prominent */}
            <ReferenceLine x={PRICING.TIER_1.LIMIT} stroke="#94a3b8" strokeWidth={2} strokeDasharray="3 3" />
            <ReferenceLine x={PRICING.TIER_2.LIMIT} stroke="#3b82f6" strokeWidth={2} strokeDasharray="3 3" />

            <Area 
              type="monotone" 
              dataKey="partnerProfit" 
              stroke="#059669" 
              strokeWidth={4}
              fill="url(#colorProfit)" 
              animationDuration={300}
              isAnimationActive={true}
            />

            {/* Highlights for Tier Changes */}
            <ReferenceDot x={PRICING.TIER_1.LIMIT} y={tier1Metrics.totalPartnerProfit} r={6} fill="#fff" stroke="#94a3b8" strokeWidth={3} />
            <ReferenceDot x={PRICING.TIER_2.LIMIT} y={tier2Metrics.totalPartnerProfit} r={6} fill="#fff" stroke="#3b82f6" strokeWidth={3} />
            
            {/* User Position */}
            <ReferenceLine x={currentUnits} stroke="#2563eb" strokeWidth={2} strokeDasharray="5 5">
            </ReferenceLine>
            
            <ReferenceDot 
                x={currentUnits} 
                y={currentMetrics.totalPartnerProfit} 
                shape={<PulsingDot stroke="#2563eb" fill="#2563eb" />}
            />

          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};