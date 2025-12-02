import React from 'react';
import { Menu } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-slate-900/80 backdrop-blur-lg border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">S</div>
            <span className="font-bold text-white text-xl tracking-tight">SATECH</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
            <a href="#simulator" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Calculadora</a>
            <a href="#contact" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Contacto</a>
            <a 
                href="#contact" 
                className="bg-white text-slate-900 hover:bg-slate-100 px-5 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105"
            >
                Quiero ser Partner
            </a>
        </div>

        <button className="md:hidden text-white p-2">
            <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};