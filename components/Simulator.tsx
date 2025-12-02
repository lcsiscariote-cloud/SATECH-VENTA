import React, { useState, useEffect, useRef } from 'react';
import { calculateMetrics, getNextTierInfo } from '../utils/calculations';
import { SimulationMetrics } from '../types';
import { usePricing } from '../context/PricingContext';
import { ProfitChart } from './ProfitChart';
import { ResultsCard } from './ResultsCard';
import { SettingsModal } from './SettingsModal';
import { generatePDF } from '../utils/pdfGenerator';
import { Calculator, DollarSign, Wallet, Users, TrendingUp, Pause, Rocket, Gauge, CheckCircle2, Lock, FileDown, Sliders } from 'lucide-react';

export const Simulator: React.FC = () => {
  const { pricing } = usePricing();
  const [units, setUnits] = useState<number>(10);
  const [inputValue, setInputValue] = useState<string>("10");
  const [metrics, setMetrics] = useState<SimulationMetrics>(calculateMetrics(10, pricing));
  const [nextTier, setNextTier] = useState<any>(null);
  
  // Animation state
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPausedForTier, setIsPausedForTier] = useState(false);
  const [showSpeedSettings, setShowSpeedSettings] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');
  const animationIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastPausedAtRef = useRef<number>(0);

  const speeds = {
    slow: 300,
    normal: 150,
    fast: 60
  };

  useEffect(() => {
    setMetrics(calculateMetrics(units, pricing));
    setNextTier(getNextTierInfo(units, pricing));
    
    if (isAnimating || isPausedForTier) {
        setInputValue(units.toString());
    }
  }, [units, isAnimating, isPausedForTier, pricing]);

  useEffect(() => {
    if (animationIntervalRef.current) {
        clearInterval(animationIntervalRef.current);
        animationIntervalRef.current = null;
    }

    if (!isAnimating || isPausedForTier) return;

    animationIntervalRef.current = setInterval(() => {
      setUnits(prev => {
        if (prev >= 200) {
          setIsAnimating(false);
          return 200;
        }

        const nextVal = prev + 1;

        if ((nextVal === pricing.TIER_1.LIMIT || nextVal === pricing.TIER_2.LIMIT) && lastPausedAtRef.current !== nextVal) {
            handleTierPause(nextVal);
            return nextVal; 
        }

        return nextVal;
      });
    }, speeds[animationSpeed]);

    return () => {
      if (animationIntervalRef.current) clearInterval(animationIntervalRef.current);
    };
  }, [isAnimating, isPausedForTier, animationSpeed, pricing]);

  const handleTierPause = (tierUnit: number) => {
      setIsPausedForTier(true);
      lastPausedAtRef.current = tierUnit;
      
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = setTimeout(() => {
          setIsPausedForTier(false);
      }, 7000);
  };

  const toggleAnimation = () => {
    if (isAnimating || isPausedForTier) {
        setIsAnimating(false);
        setIsPausedForTier(false);
        if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    } else {
        if (units >= 190) {
            setUnits(1);
            lastPausedAtRef.current = 0;
        }
        setIsAnimating(true);
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    stopAnimation();
    const val = parseInt(e.target.value, 10);
    setUnits(val);
    setInputValue(val.toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    stopAnimation();
    const rawVal = e.target.value;
    setInputValue(rawVal);
    
    if (rawVal === '') return;

    const val = parseInt(rawVal, 10);
    if (!isNaN(val) && val >= 0) {
      setUnits(val);
    }
  };

  const stopAnimation = () => {
      setIsAnimating(false);
      setIsPausedForTier(false);
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
  };

  const handleBlur = () => {
    if (inputValue === '' || parseInt(inputValue, 10) < 1) {
        setUnits(1);
        setInputValue("1");
    }
  }

  const handleDownloadPDF = () => {
      generatePDF(units);
  };

  const calculateProgress = () => {
    if (!nextTier) return 100;
    const currentTierStart = metrics.satechRentPerUnit === pricing.TIER_1.SATECH_RENT ? 0 : pricing.TIER_1.LIMIT;
    const totalRange = nextTier.nextLimit - currentTierStart;
    const currentProgress = units - currentTierStart;
    return Math.min(100, Math.max(0, (currentProgress / totalRange) * 100));
  };

  return (
    <section id="simulator" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 md:mb-6 tracking-tight">Simulador de Ganancias</h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Ajusta el número de unidades para ver cómo tu rentabilidad aumenta drásticamente.
          </p>
        </div>

        {/* Layout: Mobile Flex Column (Control -> Chart -> Stats), Desktop Grid (Control | Results) */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Controls Section (Order 1 on Mobile) */}
          <div className="w-full lg:col-span-4 space-y-4 md:space-y-6 relative lg:sticky lg:top-24 z-20 order-1">
            <div className={`bg-white p-6 md:p-8 rounded-3xl shadow-xl border overflow-hidden relative group transition-all duration-300 ${isAnimating || isPausedForTier ? 'shadow-blue-500/20 border-blue-400 ring-2 ring-blue-400/20' : 'shadow-slate-200/50 border-slate-100 hover:shadow-2xl hover:shadow-slate-200/60'}`}>
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-emerald-500"></div>
              
              {/* Header Settings */}
              <div className="flex justify-between items-center mb-2">
                <label className="text-slate-500 font-bold flex items-center gap-2 text-xs uppercase tracking-wider">
                    <Calculator className="w-4 h-4 text-blue-500" />
                    Unidades Activas
                </label>
                <div className="flex gap-1">
                  <button
                      onClick={() => setShowConfigModal(true)}
                      className="p-1.5 rounded-full text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                      title="Configurar Precios"
                  >
                      <Sliders size={16} />
                  </button>
                  <button
                      onClick={() => setShowSpeedSettings(!showSpeedSettings)}
                      className={`p-1.5 rounded-full transition-colors ${showSpeedSettings ? 'bg-slate-100 text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
                      title="Configurar Velocidad"
                  >
                      <Gauge size={16} />
                  </button>
                </div>
              </div>

              {/* Speed Settings Panel */}
              {showSpeedSettings && (
                  <div className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200 animate-in slide-in-from-top-2">
                    <h5 className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-2">
                        <Gauge size={12} /> Velocidad de Simulación
                    </h5>
                    <div className="grid grid-cols-3 gap-2">
                        {(['slow', 'normal', 'fast'] as const).map((s) => (
                            <button
                                key={s}
                                onClick={() => setAnimationSpeed(s)}
                                className={`text-xs py-2 px-1 rounded-lg font-medium transition-all ${
                                    animationSpeed === s 
                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                                }`}
                            >
                                {s === 'slow' ? 'Lenta' : s === 'normal' ? 'Normal' : 'Rápida'}
                            </button>
                        ))}
                    </div>
                  </div>
              )}
              
              {/* Input Display */}
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 md:mb-8 relative border-b border-slate-100 pb-2">
                <span className="text-3xl text-slate-300 font-light select-none">#</span>
                <input
                  type="number"
                  min="1"
                  max="10000"
                  value={inputValue}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className="w-full lg:w-auto text-6xl md:text-5xl font-bold text-slate-900 focus:outline-none bg-transparent placeholder:text-slate-200 transition-colors text-center lg:text-left"
                  placeholder="0"
                />
              </div>

              {/* Slider */}
              <div className="relative mb-8">
                 <input
                  type="range"
                  min="1"
                  max="200" 
                  value={units > 200 ? 200 : units} 
                  onChange={handleSliderChange}
                  className="w-full h-4 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all range-slider touch-none"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-3 font-medium px-1">
                    <span>1</span>
                    <span>100</span>
                    <span>200</span>
                </div>
              </div>

              {/* Main Action Button */}
              <button 
                onClick={toggleAnimation}
                className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all transform active:scale-95 text-sm md:text-base ${
                    isAnimating || isPausedForTier
                    ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200' 
                    : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20'
                }`}
              >
                {isAnimating || isPausedForTier ? (
                    <>
                        <Pause size={18} fill="currentColor" /> {isPausedForTier ? 'Analizando Nivel...' : 'Pausar Simulación'}
                    </>
                ) : (
                    <>
                        <Rocket size={18} /> Proyectar Crecimiento
                    </>
                )}
              </button>

              {/* Dynamic Feedback Area */}
              <div className="mt-6 pt-6 border-t border-slate-100 min-h-[140px]">
                {isPausedForTier ? (
                   <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200 animate-in zoom-in duration-300 shadow-sm">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-emerald-100 rounded-full text-emerald-600 shrink-0">
                             <CheckCircle2 size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-emerald-900 text-lg leading-tight mb-1">
                                {units === 30 ? '¡Nivel Intermedio!' : '¡Nivel Avanzado!'}
                            </h4>
                            <p className="text-emerald-700 text-sm leading-relaxed mb-2">
                                Has superado las {units} unidades. Tu costo baja a <strong>${metrics.satechRentPerUnit}</strong>.
                            </p>
                            <div className="text-xs font-semibold text-emerald-600/70 uppercase tracking-wide flex items-center gap-1">
                                Continuando en 7s...
                            </div>
                        </div>
                      </div>
                   </div>
                ) : nextTier ? (
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1">
                                Siguiente Meta <Lock size={12} />
                            </span>
                            <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">{nextTier.nextLimit} unidades</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2.5 mb-3 overflow-hidden">
                            <div 
                                className="bg-gradient-to-r from-blue-500 to-blue-400 h-full rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${calculateProgress()}%` }}
                            ></div>
                        </div>
                        <p className="text-sm text-slate-600 leading-snug">
                            ¡Solo faltan <strong className="text-slate-900">{nextTier.unitsNeeded} unidades</strong> para ganar <strong className="text-emerald-600">${nextTier.nextProfit}/u</strong>!
                        </p>
                    </div>
                ) : (
                    <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 animate-in fade-in zoom-in duration-500">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-100 rounded-full text-emerald-600">
                                <TrendingUp size={20} />
                            </div>
                            <div>
                                <h4 className="font-bold text-emerald-900 text-sm">¡Nivel Máximo Alcanzado!</h4>
                                <p className="text-xs text-emerald-700 mt-1">Tu rentabilidad es insuperable.</p>
                            </div>
                        </div>
                    </div>
                )}
              </div>
            </div>

            {/* Static Info Box - Hidden on Mobile to save space */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/60 hidden lg:block">
                <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                    Modelo de Negocio
                </h4>
                <ul className="space-y-6">
                    <li className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-sm border border-slate-200">1</span>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            <strong className="text-slate-900 block mb-1">Inversión Smart</strong>
                            Hardware GPS a precio distribuidor (${pricing.GPS_SALE_PRICE.toLocaleString()}).
                        </p>
                    </li>
                    <li className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-sm border border-slate-200">2</span>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            <strong className="text-slate-900 block mb-1">Renta Mensual</strong>
                            Cobras ${pricing.CLIENT_RENTAL_PRICE} a tus clientes. Flujo constante.
                        </p>
                    </li>
                    <li className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold flex items-center justify-center text-sm border border-slate-200">3</span>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            <strong className="text-slate-900 block mb-1">Escala</strong>
                            Al superar {pricing.TIER_1.LIMIT} y {pricing.TIER_2.LIMIT} unidades, tu costo baja.
                        </p>
                    </li>
                </ul>
            </div>
          </div>

          {/* Results Section (Order 2 on Mobile) */}
          <div className="w-full lg:col-span-8 space-y-4 md:space-y-6 flex flex-col order-2">
            
            {/* Chart - CRITICAL: Order 1 on Mobile (Immediately below inputs) */}
            <div className="order-1 lg:order-3">
                <ProfitChart currentUnits={units} />
            </div>

            {/* KPI Cards - Order 2 on Mobile */}
            <div className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
               <ResultsCard 
                 title="Tu Utilidad Mensual" 
                 value={metrics.totalPartnerProfit} 
                 subtitle={`$${metrics.partnerProfitPerUnit} netos por unidad`}
                 icon={Wallet}
                 variant="primary"
                 highlight={true}
               />
               <ResultsCard 
                 title="Facturación Total" 
                 value={metrics.totalClientRent} 
                 subtitle={`${units} clientes activos`}
                 icon={Users}
                 variant="neutral"
               />
               <ResultsCard 
                 title="Costo Plataforma" 
                 value={metrics.totalSatechRent} 
                 subtitle={`$${metrics.satechRentPerUnit} por unidad`}
                 icon={DollarSign}
                 variant="secondary"
               />
            </div>

            {/* Financial Summary - Order 3 on Mobile */}
            <div className={`order-3 lg:order-2 bg-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-2xl shadow-slate-900/10 flex flex-col items-start gap-6 border border-slate-800 transition-all duration-500 ${isPausedForTier ? 'ring-4 ring-emerald-500/50 scale-[1.02]' : ''}`}>
               <div className="flex flex-col md:flex-row items-center gap-6 w-full">
                   <div className="p-4 bg-white/10 rounded-full shrink-0">
                       <TrendingUp className="w-8 h-8 text-emerald-400" />
                   </div>
                   <div className="flex-grow text-center md:text-left">
                       <h4 className="text-emerald-400 text-xs md:text-sm font-bold uppercase tracking-wider mb-2">Resumen Financiero</h4>
                       <p className="text-lg md:text-2xl leading-normal font-light">
                           Con <strong className="text-white font-bold">{units} unidades</strong>, pagas <span className="text-slate-400">${metrics.totalSatechRent.toLocaleString()}</span> a SATECH y te quedas con <strong className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-1 rounded border border-emerald-400/20">${metrics.totalPartnerProfit.toLocaleString()}</strong> de utilidad pura mensual.
                       </p>
                   </div>
               </div>
               
               {/* PDF Download Button Area */}
               <div className="w-full pt-4 border-t border-slate-800 flex justify-center md:justify-end">
                  <button 
                    onClick={handleDownloadPDF}
                    className="group flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-all bg-white/5 hover:bg-emerald-600/20 px-5 py-2.5 rounded-lg border border-transparent hover:border-emerald-500/30 w-full md:w-auto justify-center"
                  >
                    <FileDown size={18} className="group-hover:text-emerald-400 transition-colors" />
                    Descargar Reporte PDF
                  </button>
               </div>
            </div>

             {/* Mobile Table Fallback - Order 4 on Mobile */}
             <div className="order-4 lg:hidden bg-white p-6 rounded-2xl border border-slate-200 mt-4">
                <h4 className="font-bold text-slate-900 mb-4">Tabulador de Ganancias</h4>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-slate-50 p-2 rounded border border-slate-100">
                        <div className="font-bold text-slate-800">1-{pricing.TIER_1.LIMIT} GPS</div>
                        <div className="text-emerald-600 font-bold mt-1">${pricing.CLIENT_RENTAL_PRICE - pricing.TIER_1.SATECH_RENT} gana</div>
                    </div>
                    <div className="bg-slate-50 p-2 rounded border border-slate-100">
                        <div className="font-bold text-slate-800">{pricing.TIER_1.LIMIT + 1}-{pricing.TIER_2.LIMIT} GPS</div>
                        <div className="text-emerald-600 font-bold mt-1">${pricing.CLIENT_RENTAL_PRICE - pricing.TIER_2.SATECH_RENT} gana</div>
                    </div>
                    <div className="bg-slate-50 p-2 rounded border border-slate-100">
                        <div className="font-bold text-slate-800">{pricing.TIER_2.LIMIT + 1}+ GPS</div>
                        <div className="text-emerald-600 font-bold mt-1">${pricing.CLIENT_RENTAL_PRICE - pricing.TIER_3.SATECH_RENT} gana</div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
      <SettingsModal isOpen={showConfigModal} onClose={() => setShowConfigModal(false)} />
    </section>
  );
};
