'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { WeatherCard } from '../../../components/cards/WeatherCard';
import { smartBusApi } from '../../../services/api';
import { RouteWeatherForecast } from '../../../types';
import { CloudRain, Clock, AlertTriangle, Info } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';

export default function RouteWeatherPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [forecasts, setForecasts] = useState<RouteWeatherForecast[]>([]);
  const [corridor, setCorridor] = useState('Chennai - Coimbatore');

  useEffect(() => {
    async function loadData() {
      try {
        const analysis = await smartBusApi.analyzeRoute('Chennai', 'Coimbatore');
        setCorridor(`${analysis.source.locationName} - ${analysis.destination.locationName}`);
        const dynamicForecasts: RouteWeatherForecast[] = analysis.weatherSamples.map((w, idx) => ({
          locationId: `sample-${idx}`,
          locationName: w.locationName,
          expectedArrivalTime: w.forecastTime || 'Live',
          tempC: w.temperatureC ?? 26,
          condition: w.condition || 'Clear Sky',
          iconType: (w.condition?.toLowerCase().includes('rain')
            ? 'rain'
            : w.condition?.toLowerCase().includes('cloud')
            ? 'cloud'
            : 'sun') as any,
          rainProbPct: w.precipitationProbabilityPct ?? 0,
          humidityPct: w.humidityPct ?? 65,
          windKmH: w.windSpeedKmH ?? 12,
          visibilityKm: w.visibilityKm ?? 10,
        }));
        setForecasts(dynamicForecasts);
      } catch (err) {
        console.error('[ROUTE WEATHER] Failed to load forecasts:', err);
      }
    }
    loadData();
  }, []);

  const chartData = forecasts.map((f) => ({
    name: f.locationName.split(' ')[0],
    eta: f.expectedArrivalTime,
    rainProb: f.rainProbPct,
    temp: f.tempC,
    wind: f.windKmH,
  }));

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <Sidebar
        role="DRIVER"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <TopNavbar
          onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          currentRole="DRIVER"
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl w-full mx-auto">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2">
              <CloudRain className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Route Weather Forecast
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Live OpenWeather intelligence along corridor: <strong>{corridor}</strong>
            </p>
          </div>

          {/* Calibration Banner */}
          <div className="p-4 rounded-2xl bg-blue-900 text-white shadow-md border border-blue-800 flex items-start gap-3">
            <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-xs">
              <p className="font-extrabold text-sm text-white">
                Live OpenWeather Corridor Monitoring
              </p>
              <p className="text-blue-200 mt-0.5">
                Real-time atmospheric telemetry tracking temperature, precipitation probability, humidity, wind gusts, and road visibility as the transit fleet traverses each waypoint.
              </p>
            </div>
          </div>

          {/* Forecast Cards Grid */}
          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Corridor Waypoint Forecasts
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {forecasts.map((forecast) => (
                <WeatherCard key={forecast.locationId} forecast={forecast} />
              ))}
            </div>
          </section>

          {/* VISUAL CHARTS SECTION */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chart 1: Rain Probability along Route */}
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-card space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Precipitation Probability Along Corridor (%)
                </h3>
                <p className="text-xs text-slate-500">Live rain chance per sampled waypoint</p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="rainGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="rainProb"
                      name="Rain Probability (%)"
                      stroke="#0284c7"
                      fillOpacity={1}
                      fill="url(#rainGradient)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Temperature & Wind */}
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-card space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Temperature (°C) & Wind (km/h)
                </h3>
                <p className="text-xs text-slate-500">Atmospheric conditions per sampled waypoint</p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="temp" name="Temperature (°C)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="wind" name="Wind Speed (km/h)" fill="#64748b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
