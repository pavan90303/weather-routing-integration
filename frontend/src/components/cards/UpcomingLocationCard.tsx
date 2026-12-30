import React from 'react';
import { UpcomingLocation } from '../../types';
import { RiskBadge } from '../safety/RiskBadge';
import { Compass, CloudRain, Clock, ShieldAlert, ArrowRight, Wind, Eye, Droplets } from 'lucide-react';
import Link from 'next/link';

interface UpcomingLocationCardProps {
  location: UpcomingLocation;
  isFeatured?: boolean;
}

export const UpcomingLocationCard: React.FC<UpcomingLocationCardProps> = ({
  location,
  isFeatured = false,
}) => {
  if (isFeatured) {
    return (
      <div className="p-6 bg-white rounded-2xl border-2 border-blue-600/30 shadow-card hover:shadow-card-hover transition-all">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                Next Immediate Location
              </span>
              <h3 className="text-xl font-extrabold text-slate-900">{location.name}</h3>
            </div>
          </div>

          <RiskBadge level={location.riskLevel} size="lg" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-5 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <div>
            <span className="text-xs text-slate-500 font-medium">Distance from Bus</span>
            <p className="text-lg font-bold text-slate-900">{location.distanceKm} km</p>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium">Expected Arrival</span>
            <p className="text-lg font-bold text-blue-700 flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {location.eta}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium">Weather at Arrival</span>
            <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
              <CloudRain className="w-4 h-4 text-cyan-600" />
              {location.weatherForecast.tempC}°C • {location.weatherForecast.condition}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium">Traffic Ahead</span>
            <p
              className={`text-sm font-bold mt-0.5 ${
                location.trafficLevel === 'HIGH'
                  ? 'text-red-600'
                  : location.trafficLevel === 'MEDIUM'
                  ? 'text-amber-600'
                  : 'text-emerald-600'
              }`}
            >
              {location.trafficLevel} TRAFFIC (+{location.trafficDelayMins}m delay)
            </p>
          </div>
        </div>

        {/* Detailed Metrics Bar */}
        <div className="grid grid-cols-3 gap-3 p-3 rounded-lg bg-slate-100/70 text-xs text-slate-600 mb-4">
          <div className="flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5 text-blue-500" />
            <span>Rain Prob: <strong>{location.weatherForecast.rainProbabilityPct}%</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5 text-slate-500" />
            <span>Wind: <strong>{location.weatherForecast.windKmH} km/h</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-slate-500" />
            <span>Visibility: <strong>{location.weatherForecast.visibilityKm} km</strong></span>
          </div>
        </div>

        {/* Forecast Window Notice */}
        <div className="mb-4 text-xs text-slate-500 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          <span>Forecast corresponds strictly to expected arrival window:</span>
          <strong className="text-slate-900 font-mono">{location.weatherForecast.forecastForTime}</strong>
        </div>

        {/* Highlights */}
        {location.highlights.length > 0 && (
          <div className="space-y-1.5 mb-5">
            {location.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end pt-3 border-t border-slate-100">
          <Link
            href="/driver/upcoming"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
          >
            <span>View Full Upcoming Intelligence</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  // Compact Card Layout for Secondary Upcoming Locations
  return (
    <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-bold text-slate-900 text-sm leading-tight">{location.name}</h4>
        <RiskBadge level={location.riskLevel} size="sm" />
      </div>

      <div className="grid grid-cols-2 gap-2 my-2 text-xs">
        <div className="p-2 rounded bg-slate-50">
          <span className="text-slate-400 block text-[10px]">Distance & ETA</span>
          <span className="font-bold text-slate-900">
            {location.distanceKm} km • {location.eta}
          </span>
        </div>
        <div className="p-2 rounded bg-slate-50">
          <span className="text-slate-400 block text-[10px]">Weather at Arrival</span>
          <span className="font-bold text-slate-900">
            {location.weatherForecast.tempC}°C {location.weatherForecast.condition}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
        <span>Traffic: <strong className="text-slate-800">{location.trafficLevel}</strong></span>
        <span>Road: <strong className="text-slate-800">{location.roadCondition}</strong></span>
      </div>
    </div>
  );
};
