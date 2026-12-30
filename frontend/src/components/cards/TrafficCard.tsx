import React from 'react';
import { TrafficSegment } from '../../types';
import { MapPin, Clock, AlertCircle, ArrowRight, ShieldCheck, TrendingUp } from 'lucide-react';

interface TrafficCardProps {
  segment: TrafficSegment;
}

export const TrafficCard: React.FC<TrafficCardProps> = ({ segment }) => {
  const getTrafficBadge = (level: 'LOW' | 'MEDIUM' | 'HIGH') => {
    switch (level) {
      case 'LOW':
        return {
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          label: 'LOW TRAFFIC (Clear)',
        };
      case 'MEDIUM':
        return {
          bg: 'bg-amber-50 text-amber-800 border-amber-200',
          label: 'MEDIUM CONGESTION',
        };
      case 'HIGH':
        return {
          bg: 'bg-red-50 text-red-700 border-red-200 animate-pulse',
          label: 'HIGH CONGESTION (Delay)',
        };
    }
  };

  const badge = getTrafficBadge(segment.trafficLevel);

  return (
    <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all">
      {/* Segment Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
          <span>{segment.startLocation}</span>
          <ArrowRight className="w-4 h-4 text-slate-400" />
          <span>{segment.endLocation}</span>
        </div>

        <span className={`px-2.5 py-1 rounded-full border text-xs font-bold ${badge.bg}`}>
          {badge.label}
        </span>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-3 my-3 p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
        <div>
          <span className="text-slate-400 block text-[10px]">Distance</span>
          <span className="font-bold text-slate-900 text-sm">{segment.distanceKm} km</span>
        </div>

        <div>
          <span className="text-slate-400 block text-[10px]">Estimated Delay</span>
          <span
            className={`font-extrabold text-sm ${
              segment.delayMins > 0 ? 'text-amber-600' : 'text-emerald-600'
            }`}
          >
            +{segment.delayMins} mins
          </span>
        </div>

        <div>
          <span className="text-slate-400 block text-[10px]">Est. Segment Duration</span>
          <span className="font-bold text-slate-900 text-sm">{segment.currentTravelTimeMins} mins</span>
        </div>
      </div>

      {/* Road Condition Remarks */}
      <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600">
        <AlertCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-900">Road Condition: </span>
          <span>{segment.roadCondition}</span>
          {segment.congestionCause && (
            <p className="text-amber-700 font-medium mt-0.5">
              Cause: {segment.congestionCause}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
