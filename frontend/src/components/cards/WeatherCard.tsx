import React from 'react';
import { RouteWeatherForecast } from '../../types';
import { CloudRain, Sun, Cloud, CloudLightning, Wind, Eye, Droplets, Clock, AlertTriangle } from 'lucide-react';

interface WeatherCardProps {
  forecast: RouteWeatherForecast;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ forecast }) => {
  const getIcon = () => {
    switch (forecast.iconType) {
      case 'rain':
        return <CloudRain className="w-8 h-8 text-blue-500" />;
      case 'storm':
        return <CloudLightning className="w-8 h-8 text-amber-500 animate-bounce" />;
      case 'sun':
        return <Sun className="w-8 h-8 text-amber-400" />;
      case 'cloud':
      default:
        return <Cloud className="w-8 h-8 text-slate-400" />;
    }
  };

  return (
    <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between">
      <div>
        {/* Header: Location & Arrival Time */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h4 className="font-extrabold text-slate-900 text-base">{forecast.locationName}</h4>
            <p className="text-xs font-semibold text-blue-600 flex items-center gap-1 mt-0.5">
              <Clock className="w-3.5 h-3.5" />
              Bus Expected Arrival: <span className="font-bold text-slate-900">{forecast.expectedArrivalTime}</span>
            </p>
          </div>
          <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">{getIcon()}</div>
        </div>

        {/* Temperature & Main Condition */}
        <div className="my-3 p-3 rounded-xl bg-slate-50 border border-slate-200/60">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-900">{forecast.tempC}°C</span>
            <span className="text-sm font-bold text-slate-700">{forecast.condition}</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 font-medium">
            Forecast calibrated for expected arrival window at {forecast.expectedArrivalTime}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 text-xs mb-3">
          <div className="p-2 rounded-lg bg-blue-50/60 border border-blue-100 text-blue-900">
            <span className="text-[10px] font-semibold text-blue-600 block flex items-center gap-1">
              <Droplets className="w-3 h-3" /> Rain Prob
            </span>
            <span className="font-extrabold text-sm">{forecast.rainProbPct}%</span>
          </div>

          <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/60 text-slate-800">
            <span className="text-[10px] font-semibold text-slate-500 block flex items-center gap-1">
              <Wind className="w-3 h-3 text-slate-400" /> Wind Speed
            </span>
            <span className="font-bold text-sm">{forecast.windKmH} km/h</span>
          </div>

          <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/60 text-slate-800">
            <span className="text-[10px] font-semibold text-slate-500 block flex items-center gap-1">
              <Eye className="w-3 h-3 text-slate-400" /> Visibility
            </span>
            <span className="font-bold text-sm">{forecast.visibilityKm} km</span>
          </div>
        </div>
      </div>

      {/* Hazard Banner if present */}
      {forecast.hazardWarning && (
        <div className="mt-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">Arrival Weather Hazard:</span>
            <span>{forecast.hazardWarning}</span>
          </div>
        </div>
      )}
    </div>
  );
};
