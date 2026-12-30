import React from 'react';
import { RouteProgressInfo } from '../../types';
import { MapPin, Navigation, Clock, CheckCircle2, ArrowRight, Flag } from 'lucide-react';
import { RiskBadge } from '../safety/RiskBadge';

interface RouteProgressProps {
  progress: RouteProgressInfo;
  currentSpeed?: number;
}

export const RouteProgress: React.FC<RouteProgressProps> = ({ progress, currentSpeed = 62 }) => {
  const pct = Math.round((progress.distanceTravelledKm / progress.totalDistanceKm) * 100);

  return (
    <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-card">
      {/* Trip Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-extrabold text-slate-900">{progress.routeName}</h3>
            <span className="px-2 py-0.5 text-xs font-mono font-bold bg-blue-50 text-blue-700 rounded border border-blue-100">
              TRIP #{progress.tripId}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Departed at <span className="font-semibold text-slate-700">{progress.startTime}</span> • Scheduled Bus #{progress.busId}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-slate-500 font-medium">Estimated Arrival</span>
            <p className="text-sm font-bold text-slate-900 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              {progress.estimatedArrivalTotal}
            </p>
          </div>
        </div>
      </div>

      {/* Origin -> Destination Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Starting Point</span>
            <p className="text-sm font-bold text-slate-900 leading-tight">{progress.startLocation}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-white shrink-0 shadow-sm shadow-blue-500/30">
            <Navigation className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Current Bus Location</span>
            <p className="text-sm font-extrabold text-slate-900 leading-tight">
              {progress.currentStop.name}
            </p>
            <span className="text-xs text-blue-700 font-semibold">{currentSpeed} km/h • Active</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-200 text-slate-700 shrink-0">
            <Flag className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Final Destination</span>
            <p className="text-sm font-bold text-slate-900 leading-tight">{progress.destinationLocation}</p>
          </div>
        </div>
      </div>

      {/* Progress Bar Statistics */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-600">
            Travelled: <strong className="text-slate-900">{progress.distanceTravelledKm} km</strong> ({pct}%)
          </span>
          <span className="text-slate-600">
            Remaining: <strong className="text-slate-900">{(progress.totalDistanceKm - progress.distanceTravelledKm).toFixed(1)} km</strong>
          </span>
        </div>

        <div className="w-full h-3 rounded-full bg-slate-100 p-0.5 border border-slate-200 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Differentiated Visual Route Progress Timeline */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
          Route Waypoint Progression
        </h4>

        <div className="relative flex flex-wrap md:flex-nowrap items-center justify-between gap-3">
          {/* Completed Stops */}
          {progress.completedStops.map((stop, idx) => (
            <div key={idx} className="flex-1 min-w-[120px] flex items-center gap-2">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 border-2 border-emerald-500 flex items-center justify-center text-xs font-bold shadow-xs">
                  ✓
                </div>
                <div className="w-0.5 h-6 bg-emerald-300 md:hidden my-1" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 leading-tight">{stop.name}</p>
                <p className="text-[11px] text-emerald-600 font-medium">Passed {stop.time}</p>
              </div>
            </div>
          ))}

          {/* Current Bus Stop */}
          <div className="flex-1 min-w-[140px] p-2.5 rounded-xl bg-blue-50 border-2 border-blue-500 flex items-center gap-3 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold shadow-xs animate-pulse">
              <Navigation className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">Current Location</span>
              <p className="text-xs font-extrabold text-slate-900 leading-tight">{progress.currentStop.name}</p>
            </div>
          </div>

          {/* Upcoming Stops */}
          {progress.upcomingStops.map((stop, idx) => (
            <div key={idx} className="flex-1 min-w-[130px] flex items-center gap-2 opacity-90">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 border-2 border-slate-300 flex items-center justify-center text-xs font-bold">
                  {idx + 1}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <p className="text-xs font-bold text-slate-900 leading-tight">{stop.name}</p>
                </div>
                <p className="text-[11px] text-slate-500">
                  ETA {stop.eta} • {stop.distanceKm} km
                </p>
                <div className="mt-0.5">
                  <RiskBadge level={stop.risk} size="sm" showIcon={false} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
