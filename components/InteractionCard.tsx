import React from 'react';
import { InteractionData, InteractionSeverity } from '../types';

interface Props {
  interaction: InteractionData;
}

export const InteractionCard: React.FC<Props> = ({ interaction }) => {
  const getSeverityColor = (severity: InteractionSeverity) => {
    switch (severity) {
      case InteractionSeverity.CONTRAINDICATED: return 'bg-red-50 border-red-500 text-red-900';
      case InteractionSeverity.HIGH: return 'bg-orange-50 border-orange-500 text-orange-900';
      case InteractionSeverity.MODERATE: return 'bg-yellow-50 border-yellow-500 text-yellow-900';
      case InteractionSeverity.LOW: return 'bg-blue-50 border-blue-500 text-blue-900';
      default: return 'bg-gray-50 border-gray-500 text-gray-900';
    }
  };

  const getSeverityBadge = (severity: InteractionSeverity) => {
     switch (severity) {
      case InteractionSeverity.CONTRAINDICATED: return 'bg-red-100 text-red-800 border-red-200';
      case InteractionSeverity.HIGH: return 'bg-orange-100 text-orange-800 border-orange-200';
      case InteractionSeverity.MODERATE: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  }

  return (
    <div className={`border-r-4 rounded-lg shadow-sm mb-4 overflow-hidden transition-shadow hover:shadow-md ${getSeverityColor(interaction.severity)}`}>
      <div className="p-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
          <h3 className="font-bold text-lg flex flex-wrap items-center gap-2">
            <span className="bg-white/80 px-2 py-1 rounded text-gray-800 shadow-sm">{interaction.drugA}</span>
            <span className="text-gray-400">➕</span>
            <span className="bg-white/80 px-2 py-1 rounded text-gray-800 shadow-sm">{interaction.drugB || interaction.foodOrCondition}</span>
          </h3>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getSeverityBadge(interaction.severity)} whitespace-nowrap`}>
            {interaction.severity}
          </span>
        </div>
        
        <div className="space-y-3 text-sm leading-relaxed">
          <div className="bg-white/60 p-3 rounded-md">
            <div className="font-bold mb-1 text-opacity-90 flex items-center gap-1">
              <span>⚡</span> التأثير (Effect):
            </div>
            <p>{interaction.effect}</p>
          </div>
          
          <div className="bg-white/60 p-3 rounded-md">
            <div className="font-bold mb-1 text-opacity-90 flex items-center gap-1">
              <span>🔬</span> الآلية (Mechanism):
            </div>
            <p>{interaction.mechanism}</p>
          </div>

          <div className="bg-white/90 p-3 rounded-md border-r-2 border-current shadow-sm">
            <div className="font-bold mb-1 text-opacity-90 flex items-center gap-1">
              <span>🛡️</span> الحل/التدبير (Management):
            </div>
            <p className="font-medium">{interaction.management}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
