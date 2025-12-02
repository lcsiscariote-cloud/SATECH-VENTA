import React, { useState, useEffect } from 'react';
import { X, Save, RotateCcw } from 'lucide-react';
import { usePricing, DEFAULT_PRICING } from '../context/PricingContext';
import { PricingConfig } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { pricing, updatePricing, resetPricing } = usePricing();
  const [localConfig, setLocalConfig] = useState<PricingConfig>(pricing);

  // Sync local state when modal opens or context changes
  useEffect(() => {
    if (isOpen) {
      setLocalConfig(pricing);
    }
  }, [isOpen, pricing]);

  if (!isOpen) return null;

  const handleChange = (path: string, value: string) => {
    const numValue = parseInt(value) || 0;

    // Deep clone to update nested properties
    const newConfig = JSON.parse(JSON.stringify(localConfig));

    if (path.includes('.')) {
      const [parent, child] = path.split('.');
      if (parent === 'TIER_1') newConfig.TIER_1[child as keyof typeof newConfig.TIER_1] = numValue;
      if (parent === 'TIER_2') newConfig.TIER_2[child as keyof typeof newConfig.TIER_2] = numValue;
      if (parent === 'TIER_3') newConfig.TIER_3[child as keyof typeof newConfig.TIER_3] = numValue;
    } else {
      (newConfig as any)[path] = numValue;
    }

    setLocalConfig(newConfig);
  };

  const handleSave = () => {
    updatePricing(localConfig);
    onClose();
  };

  const handleReset = () => {
    if (confirm('¿Estás seguro de que deseas restaurar los valores predeterminados?')) {
      resetPricing();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">

        {/* Header */}
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Configuración de Precios</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">

          {/* Section: General */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Valores Base</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Precio Venta GPS ($)</label>
                <input
                  type="number"
                  value={localConfig.GPS_SALE_PRICE}
                  onChange={(e) => handleChange('GPS_SALE_PRICE', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Renta Cliente ($)</label>
                <input
                  type="number"
                  value={localConfig.CLIENT_RENTAL_PRICE}
                  onChange={(e) => handleChange('CLIENT_RENTAL_PRICE', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 my-2"></div>

          {/* Section: Tiers */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Niveles (Escala)</h4>

            {/* Tier 1 */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-700">Nivel Inicial (Tier 1)</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-500">Límite Unidades</label>
                  <input
                    type="number"
                    value={localConfig.TIER_1.LIMIT}
                    onChange={(e) => handleChange('TIER_1.LIMIT', e.target.value)}
                    className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Costo Satech ($)</label>
                  <input
                    type="number"
                    value={localConfig.TIER_1.SATECH_RENT}
                    onChange={(e) => handleChange('TIER_1.SATECH_RENT', e.target.value)}
                    className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>

             {/* Tier 2 */}
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-700">Nivel Intermedio (Tier 2)</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-500">Límite Unidades</label>
                  <input
                    type="number"
                    value={localConfig.TIER_2.LIMIT}
                    onChange={(e) => handleChange('TIER_2.LIMIT', e.target.value)}
                    className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Costo Satech ($)</label>
                  <input
                    type="number"
                    value={localConfig.TIER_2.SATECH_RENT}
                    onChange={(e) => handleChange('TIER_2.SATECH_RENT', e.target.value)}
                    className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>

             {/* Tier 3 */}
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-slate-700">Nivel Avanzado (Tier 3)</span>
                <span className="text-xs text-slate-400 font-normal">Sin límite superior</span>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="text-xs text-slate-500">Costo Satech ($)</label>
                  <input
                    type="number"
                    value={localConfig.TIER_3.SATECH_RENT}
                    onChange={(e) => handleChange('TIER_3.SATECH_RENT', e.target.value)}
                    className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <RotateCcw size={16} /> Restaurar
          </button>
          <div className="flex gap-3">
            <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
            >
                Cancelar
            </button>
            <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
            >
                <Save size={16} /> Guardar Cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
