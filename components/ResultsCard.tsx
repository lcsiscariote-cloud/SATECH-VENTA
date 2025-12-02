import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ResultsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: 'primary' | 'secondary' | 'neutral';
  highlight?: boolean;
}

export const ResultsCard: React.FC<ResultsCardProps> = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  variant = 'neutral',
  highlight = false
}) => {
  const getColors = () => {
    switch (variant) {
      case 'primary': return 'bg-emerald-50 border-emerald-200 text-emerald-900';
      case 'secondary': return 'bg-blue-50 border-blue-200 text-blue-900';
      default: return 'bg-white border-slate-200 text-slate-900';
    }
  };

  const getIconColors = () => {
    switch (variant) {
        case 'primary': return 'text-emerald-500 bg-emerald-100';
        case 'secondary': return 'text-blue-500 bg-blue-100';
        default: return 'text-slate-500 bg-slate-100';
    }
  }

  return (
    <div className={`p-6 rounded-xl border ${getColors()} shadow-sm transition-all duration-300 ${highlight ? 'ring-2 ring-emerald-400 transform scale-[1.02]' : ''}`}>
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-sm font-semibold uppercase tracking-wider opacity-70">{title}</h4>
        <div className={`p-2 rounded-lg ${getIconColors()}`}>
            <Icon size={20} />
        </div>
      </div>
      <div className="text-3xl font-bold mb-1 tracking-tight">
        {typeof value === 'number' ? `$${value.toLocaleString()}` : value}
      </div>
      {subtitle && <p className="text-sm opacity-75 font-medium">{subtitle}</p>}
    </div>
  );
};