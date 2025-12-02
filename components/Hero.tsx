import React from 'react';
import { TrendingUp, ShieldCheck, Zap, ChevronRight } from 'lucide-react';

interface HeroProps {
  onStartSimulation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartSimulation }) => {
  return (
    <div className="relative bg-slate-900 text-white overflow-hidden min-h-[85vh] md:min-h-[90vh] flex items-center">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 z-0"></div>
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-600/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-emerald-500/10 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 z-0 mix-blend-overlay"></div>
      
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700 rounded-full px-3 py-1 md:px-4 md:py-1.5 mb-6 md:mb-8 backdrop-blur-md hover:bg-slate-800/70 transition-colors cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-300 text-[10px] md:text-xs font-semibold tracking-wide uppercase">Programa de Partners 2025 - 2026</span>
          </div>
          
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 md:mb-8 leading-tight">
            Conviértete en Partner SATECH y genera <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">Ingresos Recurrentes</span>
          </h1>
          
          <p className="text-base md:text-xl text-slate-400 mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed px-2">
            Únete a nuestra red. Ofrece soluciones de rastreo satelital de clase mundial y construye un negocio rentable con nuestro modelo escalable.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 md:mb-16 px-4">
            <button 
              onClick={onStartSimulation}
              className="group bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-6 md:py-4 md:px-8 rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(37,99,235,0.3)] flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              Simula tus Ganancias
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="#contact"
              className="bg-white/5 hover:bg-white/10 text-white font-semibold py-3.5 px-6 md:py-4 md:px-8 rounded-full transition-all border border-white/10 backdrop-blur-sm flex items-center justify-center w-full sm:w-auto"
            >
              Contactar Asesor
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-left">
            <div className="bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-700/50 backdrop-blur-sm hover:border-slate-600 transition-colors">
              <div className="bg-emerald-500/20 p-2.5 md:p-3 rounded-xl w-fit mb-4 md:mb-5">
                <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-white">Ingresos Recurrentes</h3>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed">Construye una cartera que te paga mes a mes. Cuantos más dispositivos actives, mayor es tu margen.</p>
            </div>
            <div className="bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-700/50 backdrop-blur-sm hover:border-slate-600 transition-colors">
              <div className="bg-blue-500/20 p-2.5 md:p-3 rounded-xl w-fit mb-4 md:mb-5">
                <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-white">Tecnología Probada</h3>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed">Respaldo de infraestructura sólida. Nosotros nos encargamos del soporte técnico complejo.</p>
            </div>
            <div className="bg-slate-800/40 p-6 md:p-8 rounded-2xl border border-slate-700/50 backdrop-blur-sm hover:border-slate-600 transition-colors">
              <div className="bg-purple-500/20 p-2.5 md:p-3 rounded-xl w-fit mb-4 md:mb-5">
                <Zap className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-white">Escalabilidad Total</h3>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed">Sin techos de ganancia. Nuestro modelo premia el volumen: supera las 30 unidades y tu costo baja.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};