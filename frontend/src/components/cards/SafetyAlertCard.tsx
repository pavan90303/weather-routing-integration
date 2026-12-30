import React from 'react';
import { SafetyAlert } from '../../types';
import { RiskBadge } from '../safety/RiskBadge';
import {
  CloudRain,
  Waves,
  Mountain,
  Ban,
  Car,
  Eye,
  ShieldAlert,
  Clock,
  MapPin,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface SafetyAlertCardProps {
  alert: SafetyAlert;
  onAcknowledge?: (alertId: string) => void;
}

export const SafetyAlertCard: React.FC<SafetyAlertCardProps> = ({ alert, onAcknowledge }) => {
  const getIcon = () => {
    switch (alert.type) {
      case 'FLOODING':
        return <Waves className="w-6 h-6 text-red-600" />;
      case 'HEAVY_RAIN':
        return <CloudRain className="w-6 h-6 text-blue-600" />;
      case 'LANDSLIDE':
        return <Mountain className="w-6 h-6 text-amber-600" />;
      case 'ROAD_CLOSURE':
        return <Ban className="w-6 h-6 text-rose-600" />;
      case 'TRAFFIC_INCIDENT':
        return <Car className="w-6 h-6 text-amber-500" />;
      case 'FOG_LOW_VISIBILITY':
        return <Eye className="w-6 h-6 text-cyan-600" />;
      default:
        return <ShieldAlert className="w-6 h-6 text-slate-600" />;
    }
  };

  const isHighPriority = alert.severity === 'HIGH' || alert.severity === 'CRITICAL';

  return (
    <div
      className={`p-5 rounded-2xl border transition-all ${
        isHighPriority
          ? 'bg-red-50/40 border-red-200 shadow-md ring-1 ring-red-500/20'
          : 'bg-white border-slate-200 shadow-card hover:shadow-card-hover'
      }`}
    >
      {/* Top Bar: Icon, Title & Severity */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`p-2.5 rounded-xl shrink-0 ${
              isHighPriority ? 'bg-red-100 border border-red-200' : 'bg-slate-100'
            }`}
          >
            {getIcon()}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-800">
                #{alert.id}
              </span>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {alert.timestamp}
              </span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-base md:text-lg leading-tight mt-0.5">
              {alert.title}
            </h3>
          </div>
        </div>

        <RiskBadge level={alert.severity} size="md" />
      </div>

      {/* Distance & Location Info */}
      <div className="flex flex-wrap items-center gap-4 my-3 p-3 rounded-xl bg-white/80 border border-slate-200/80 text-xs">
        <div className="flex items-center gap-1.5 font-bold text-slate-900">
          <MapPin className="w-4 h-4 text-blue-600" />
          <span>{alert.location}</span>
        </div>
        <div className="text-slate-500">
          Distance from Bus: <strong className="text-slate-900 font-mono">{alert.distanceKmFromBus} km ahead</strong>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs md:text-sm text-slate-700 leading-relaxed mb-4">
        {alert.description}
      </p>

      {/* Recommended Driver Action */}
      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 mb-4">
        <div className="flex items-center gap-1.5 font-bold text-amber-800 mb-1">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          RECOMMENDED ACTION:
        </div>
        <p className="font-medium text-slate-900">{alert.recommendedAction}</p>
      </div>

      {/* Footer: Source Verification & Acknowledge */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Source:</span>
          <span className="font-semibold text-slate-700">{alert.officialSource}</span>
          <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            VERIFIED
          </span>
        </div>

        {onAcknowledge && (
          <button
            onClick={() => onAcknowledge(alert.id)}
            className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors"
          >
            Acknowledge Alert
          </button>
        )}
      </div>
    </div>
  );
};
