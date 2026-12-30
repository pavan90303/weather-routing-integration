import React from 'react';
import { AlternativeStop, PassengerStop } from '../../types';
import { RiskBadge } from './RiskBadge';
import { ShieldCheck, AlertTriangle, CheckCircle2, ArrowRight, MapPin, Sparkles, Navigation, Layers } from 'lucide-react';

interface AlternativeStopComparisonProps {
  originalStop: PassengerStop;
  alternatives: AlternativeStop[];
  onSelectAlternative: (alternativeId: string) => void;
  selectedAlternativeId?: string;
}

export const AlternativeStopComparison: React.FC<AlternativeStopComparisonProps> = ({
  originalStop,
  alternatives,
  onSelectAlternative,
  selectedAlternativeId,
}) => {
  return (
    <div className="space-y-6">
      {/* Safety Protocol Banner */}
      <div className="p-4 rounded-2xl bg-blue-900 text-white shadow-md border border-blue-700 flex items-start gap-3">
        <Sparkles className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-extrabold text-sm text-white">Proactive Safety Recommendation Engine</h4>
          <p className="text-xs text-blue-200 mt-1 leading-relaxed">
            Safety score is computed prioritizing dry platform accessibility, shelter, lighting, and flood prevention over raw geographical distance. The system prioritizes passenger well-being over minor route detours.
          </p>
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ORIGINAL UNSAFE STOP */}
        <div className="p-5 rounded-2xl bg-red-50/50 border-2 border-red-300 shadow-sm relative">
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
              ORIGINAL STOP (UNSAFE)
            </span>
          </div>

          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Current Booking Location
          </span>
          <h3 className="text-lg font-black text-slate-900 mb-2">{originalStop.stopName}</h3>

          <div className="flex items-center gap-2 mb-4">
            <RiskBadge status={originalStop.safetyStatus} size="sm" />
            <span className="text-xs font-mono font-bold text-red-700">Safety Score: 38 / 100</span>
          </div>

          {/* Comparison Points */}
          <div className="space-y-2 text-xs border-t border-red-200/80 pt-3">
            <div className="flex justify-between py-1 border-b border-red-100">
              <span className="text-slate-600">Distance from Bus:</span>
              <span className="font-bold text-slate-900">{originalStop.distanceKmFromBus} km</span>
            </div>
            <div className="flex justify-between py-1 border-b border-red-100">
              <span className="text-slate-600">Expected Arrival Weather:</span>
              <span className="font-bold text-red-700">{originalStop.weatherCondition}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-red-100">
              <span className="text-slate-600">Boarding Curb Condition:</span>
              <span className="font-bold text-red-700">{originalStop.roadAccessibility}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-600">Affected Passengers:</span>
              <span className="font-bold text-slate-900">{originalStop.affectedPassengerCount} Pax</span>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-red-100/80 text-red-900 text-xs font-semibold">
            ⚠️ Curb flooding warning at expected arrival window ({originalStop.expectedArrival}).
          </div>
        </div>

        {/* RECOMMENDED ALTERNATIVE STOP */}
        {alternatives.map((alt) => {
          const isSelected = selectedAlternativeId === alt.id || alt.isRecommended;

          return (
            <div
              key={alt.id}
              className={`p-5 rounded-2xl border-2 transition-all relative ${
                isSelected
                  ? 'bg-emerald-50/50 border-emerald-500 shadow-lg ring-2 ring-emerald-500/20'
                  : 'bg-white border-slate-200 shadow-card'
              }`}
            >
              {alt.isRecommended && (
                <div className="absolute -top-3 left-4 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold flex items-center gap-1 shadow-md">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  RECOMMENDED SAFE OPTION
                </div>
              )}

              <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block mb-1 mt-1">
                Alternative Stop Option
              </span>
              <h3 className="text-lg font-black text-slate-900 mb-2">{alt.stopName}</h3>

              <div className="flex items-center gap-3 mb-4">
                <RiskBadge level={alt.riskLevel} size="sm" />
                <span className="text-xs font-mono font-black text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded border border-emerald-300">
                  Safety Score: {alt.safetyScore} / 100
                </span>
              </div>

              {/* Comparison Points */}
              <div className="space-y-2 text-xs border-t border-emerald-200/80 pt-3">
                <div className="flex justify-between py-1 border-b border-emerald-100">
                  <span className="text-slate-600">Distance from Original:</span>
                  <span className="font-bold text-slate-900">{alt.distanceKmFromOriginal} km (+3 min detour)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-emerald-100">
                  <span className="text-slate-600">Expected Arrival Weather:</span>
                  <span className="font-bold text-emerald-700">{alt.weatherCondition}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-emerald-100">
                  <span className="text-slate-600">Platform Condition:</span>
                  <span className="font-bold text-emerald-700">{alt.roadAccessibility}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-600">Safety Features:</span>
                  <span className="font-bold text-emerald-800">
                    {alt.features.slice(0, 2).join(' • ')}
                  </span>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-emerald-100/80 text-emerald-900 text-xs font-medium">
                {alt.recommendationReason}
              </div>

              <div className="mt-5 pt-3 border-t border-emerald-200 flex justify-end">
                <button
                  onClick={() => onSelectAlternative(alt.id)}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm & Reroute to {alt.stopName}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
