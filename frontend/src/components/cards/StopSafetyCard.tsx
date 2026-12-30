import React from 'react';
import { PassengerStop } from '../../types';
import { RiskBadge } from '../safety/RiskBadge';
import { Users, Clock, CloudRain, MapPin, ShieldAlert, ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';
import Link from 'next/link';

interface StopSafetyCardProps {
  stop: PassengerStop;
  onSelectForAlternatives?: (stopId: string) => void;
}

export const StopSafetyCard: React.FC<StopSafetyCardProps> = ({
  stop,
  onSelectForAlternatives,
}) => {
  return (
    <div
      className={`p-5 rounded-2xl border transition-all ${
        stop.isUnsafe
          ? 'bg-red-50/30 border-red-200 shadow-md ring-1 ring-red-500/30'
          : 'bg-white border-slate-200 shadow-card hover:shadow-card-hover'
      }`}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
              {stop.type} STOP
            </span>
            <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-blue-600" />
              <strong>{stop.affectedPassengerCount}</strong> Passengers Affected
            </span>
          </div>
          <h3 className="font-extrabold text-slate-900 text-base md:text-lg leading-tight mt-1">
            {stop.stopName}
          </h3>
        </div>

        <RiskBadge status={stop.safetyStatus} size="md" />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4 p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
        <div>
          <span className="text-slate-400 block text-[10px]">Distance from Bus</span>
          <span className="font-bold text-slate-900">{stop.distanceKmFromBus} km</span>
        </div>

        <div>
          <span className="text-slate-400 block text-[10px]">Expected Arrival</span>
          <span className="font-bold text-blue-700 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {stop.expectedArrival}
          </span>
        </div>

        <div>
          <span className="text-slate-400 block text-[10px]">Weather at Arrival</span>
          <span className="font-semibold text-slate-900 flex items-center gap-1">
            <CloudRain className="w-3 h-3 text-cyan-600" />
            {stop.weatherCondition}
          </span>
        </div>

        <div>
          <span className="text-slate-400 block text-[10px]">Road Accessibility</span>
          <span
            className={`font-bold text-[11px] ${
              stop.roadAccessibility === 'FLOODED_BAY'
                ? 'text-red-600'
                : stop.roadAccessibility === 'PARTIALLY_BLOCKED'
                ? 'text-amber-600'
                : 'text-emerald-600'
            }`}
          >
            {stop.roadAccessibility.replace('_', ' ')}
          </span>
        </div>
      </div>

      {/* Description & Risk Warning */}
      <p className="text-xs text-slate-600 mb-4">{stop.riskDescription}</p>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
        <Link
          href={`/driver/passenger-stops/${stop.id}`}
          className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors flex items-center gap-1.5"
        >
          <span>View Safety Analysis</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        {stop.isUnsafe && (
          <Link
            href={`/driver/passenger-stops/${stop.id}`}
            className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 animate-pulse"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Find Alternative Stop</span>
          </Link>
        )}
      </div>
    </div>
  );
};
