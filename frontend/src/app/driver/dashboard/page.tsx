'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { MobileNav } from '../../../components/layout/MobileNav';
import { SimpleMap } from '../../../components/maps/SimpleMap';
import { RiskBadge } from '../../../components/safety/RiskBadge';
import { smartBusApi } from '../../../services/api';
import { RouteAnalysisResponse } from '../../../types';
import {
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Navigation,
  Droplets,
  Wind,
  Eye,
  CloudRain,
  RefreshCw,
  ArrowLeftRight,
  ShieldCheck,
} from 'lucide-react';

export default function DriverDashboardPage() {
  const router = useRouter();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Dynamic Route & OpenWeather Live states
  const [sourceInput, setSourceInput] = useState('Chennai');
  const [destinationInput, setDestinationInput] = useState('Coimbatore');
  const [activeSource, setActiveSource] = useState('Chennai');
  const [activeDestination, setActiveDestination] = useState('Coimbatore');
  
  // Dual-mode: 'route' for corridor, 'city' for direct city lookup
  const [weatherMode, setWeatherMode] = useState<'route' | 'city'>('route');
  const [citySearchInput, setCitySearchInput] = useState('');
  const [cityWeatherData, setCityWeatherData] = useState<any>(null);
  const [isCitySearching, setIsCitySearching] = useState(false);
  const [citySearchError, setCitySearchError] = useState<string | null>(null);

  const [analysis, setAnalysis] = useState<RouteAnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Live route analysis fetcher
  const fetchLiveRouteAnalysis = async (src: string, dst: string) => {
    const cleanSrc = src.trim();
    const cleanDst = dst.trim();
    if (!cleanSrc || !cleanDst) {
      setErrorMessage('Please enter both origin and destination locations');
      return;
    }
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await smartBusApi.analyzeRoute(cleanSrc, cleanDst);
      if (data) {
        setAnalysis(data);
        if (data.source?.locationName) {
          setActiveSource(data.source.locationName);
        }
        if (data.destination?.locationName) {
          setActiveDestination(data.destination.locationName);
        }
      }
      if (data.error && !data.source?.temperatureC && !data.destination?.temperatureC) {
        setErrorMessage(data.error);
      } else {
        setErrorMessage(null);
      }
    } catch (err: any) {
      console.error('[ROUTE ANALYSIS ERROR] Driver dashboard fetch exception:', err);
      setErrorMessage(`Unable to complete route analysis between "${cleanSrc}" and "${cleanDst}". Please check connectivity or location names.`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveRouteAnalysis(activeSource, activeDestination);
  }, []);

  const handleRouteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSource(sourceInput);
    setActiveDestination(destinationInput);
    fetchLiveRouteAnalysis(sourceInput, destinationInput);
  };

  const handleSwap = () => {
    const nextSrc = destinationInput;
    const nextDst = sourceInput;
    setSourceInput(nextSrc);
    setDestinationInput(nextDst);
    setActiveSource(nextSrc);
    setActiveDestination(nextDst);
    fetchLiveRouteAnalysis(nextSrc, nextDst);
  };

  const handleCitySearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = citySearchInput.trim();
    if (!clean) return;
    setIsCitySearching(true);
    setCitySearchError(null);
    try {
      const data = await smartBusApi.getCityWeather(clean);
      if (data.error) {
        setCitySearchError(data.error);
      } else {
        setCityWeatherData(data);
        setCitySearchError(null);
      }
    } catch (err: any) {
      console.error('[CITY WEATHER SEARCH ERROR]', err);
      setCitySearchError(`Unable to fetch live weather for "${clean}"`);
    } finally {
      setIsCitySearching(false);
    }
  };

  const handleSetAsSource = (city: string) => {
    setSourceInput(city);
    setActiveSource(city);
    setWeatherMode('route');
    fetchLiveRouteAnalysis(city, destinationInput);
  };

  const handleSetAsDestination = (city: string) => {
    setDestinationInput(city);
    setActiveDestination(city);
    setWeatherMode('route');
    fetchLiveRouteAnalysis(sourceInput, city);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans pb-16 lg:pb-0">
      {/* Sidebar */}
      <Sidebar
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <TopNavbar onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl w-full mx-auto">
          {/* Top Bar with Back Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => router.push('/')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Back to Home</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Data Engine Active
              </span>
            </div>
          </div>

          {/* Header Title */}
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Driver Dashboard
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Active Corridor:{' '}
              <strong>
                {analysis?.source?.locationName || activeSource} &rarr;{' '}
                {analysis?.upcomingLocation?.locationName || 'Upcoming Waypoint'} &rarr;{' '}
                {analysis?.destination?.locationName || activeDestination}
              </strong>
            </p>
          </div>

          {/* ==================================================
              DYNAMIC ROUTE / CITY WEATHER INPUT SECTION
          ================================================== */}
          <section className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
            {/* Mode Switcher Tabs */}
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Weather &amp; Corridor Intelligence
                </h2>
              </div>
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setWeatherMode('route')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    weatherMode === 'route'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Route Corridor (Source &amp; Destination)
                </button>
                <button
                  type="button"
                  onClick={() => setWeatherMode('city')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    weatherMode === 'city'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Direct City Weather Checker
                </button>
              </div>
            </div>

            {weatherMode === 'route' ? (
              <form onSubmit={handleRouteSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="flex-1 relative">
                  <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400 uppercase">From</span>
                  <input
                    type="text"
                    value={sourceInput}
                    onChange={(e) => setSourceInput(e.target.value)}
                    placeholder="Enter Source City (e.g. Chennai)"
                    className="w-full pt-6 pb-2 px-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSwap}
                  title="Swap source and destination"
                  className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors self-center sm:self-stretch flex items-center justify-center"
                >
                  <ArrowLeftRight className="w-4 h-4" />
                </button>

                <div className="flex-1 relative">
                  <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400 uppercase">To</span>
                  <input
                    type="text"
                    value={destinationInput}
                    onChange={(e) => setDestinationInput(e.target.value)}
                    placeholder="Enter Destination City (e.g. Coimbatore)"
                    className="w-full pt-6 pb-2 px-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>{isLoading ? 'Analyzing...' : 'Update Route'}</span>
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                <form onSubmit={handleCitySearch} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-2.5 text-[10px] font-bold text-slate-400 uppercase">City Name</span>
                    <input
                      type="text"
                      value={citySearchInput}
                      onChange={(e) => setCitySearchInput(e.target.value)}
                      placeholder="Enter any city name (e.g. Chennai, Salem, Delhi, Mumbai, Bengaluru...)"
                      className="w-full pt-6 pb-2 px-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isCitySearching}
                    className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-black text-xs transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                  >
                    <RefreshCw className={`w-4 h-4 ${isCitySearching ? 'animate-spin' : ''}`} />
                    <span>{isCitySearching ? 'Checking...' : 'Check Live Weather'}</span>
                  </button>
                </form>

                {citySearchError && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{citySearchError}</span>
                  </div>
                )}

                {cityWeatherData && (
                  <div className="p-5 bg-gradient-to-br from-blue-50/60 to-indigo-50/60 rounded-2xl border border-blue-200 shadow-sm space-y-4">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
                          Direct City Weather Result
                        </span>
                        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                          <span>{cityWeatherData.locationName}</span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            OpenWeather Live
                          </span>
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSetAsSource(cityWeatherData.locationName)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-700 hover:bg-blue-50 transition-colors shadow-xs"
                        >
                          Set as Source
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSetAsDestination(cityWeatherData.locationName)}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors shadow-xs"
                        >
                          Set as Destination
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-blue-100">
                      <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-xs">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Temperature</span>
                        <div className="text-2xl font-black text-slate-900 mt-0.5">
                          {cityWeatherData.temperatureC !== undefined ? `${cityWeatherData.temperatureC}°C` : '--'}
                        </div>
                        <span className="text-[11px] text-slate-500 font-medium">
                          Feels like {cityWeatherData.apparentTemperatureC ?? cityWeatherData.temperatureC}°C
                        </span>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-xs">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Condition</span>
                        <div className="text-sm font-black text-blue-700 mt-1">
                          {cityWeatherData.condition || 'Clear'}
                        </div>
                        <span className="text-[11px] text-slate-500 font-medium">
                          Rain: {cityWeatherData.rainfallMmPerHour ?? 0} mm/h
                        </span>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-xs">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Wind Speed</span>
                        <div className="text-lg font-black text-slate-900 mt-0.5">
                          {cityWeatherData.windSpeedKmH
                            ? `${(cityWeatherData.windSpeedKmH / 3.6).toFixed(1)} m/s`
                            : '0 m/s'}
                        </div>
                        <span className="text-[11px] text-slate-500 font-medium">
                          {cityWeatherData.windSpeedKmH ?? 0} km/h
                        </span>
                      </div>

                      <div className="p-3 bg-white rounded-xl border border-slate-100 shadow-xs">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Atmosphere</span>
                        <div className="text-lg font-black text-slate-900 mt-0.5">
                          {cityWeatherData.humidityPct ?? 0}%
                        </div>
                        <span className="text-[11px] text-slate-500 font-medium">
                          Vis: {cityWeatherData.visibilityKm ?? 10} km
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {errorMessage && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </section>

          {/* ==================================================
              SECTION 1 – LIVE ATMOSPHERIC METRICS (OPENWEATHER LIVE)
          ================================================== */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <span>Route Atmospheric Conditions</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                  OpenWeather Live
                </span>
              </h2>
              {analysis?.route?.provider && (
                <span className="text-[11px] font-bold text-slate-500">
                  Routing: <strong className="text-blue-600">{analysis.route.provider}</strong> ({analysis.route.distanceKm} km)
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Origin Card */}
              <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
                    Origin Weather
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {analysis?.source?.forecastTime || 'Live'}
                  </span>
                </div>
                <div>
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <h3 className="text-lg font-black text-slate-900">
                      {analysis?.source?.locationName || activeSource}
                    </h3>
                    {analysis?.source?.areaDetails && (
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-extrabold border border-blue-100">
                        {analysis.source.areaDetails}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-black text-slate-900">
                      {analysis?.source?.temperatureC !== undefined ? `${analysis.source.temperatureC}°C` : '--'}
                    </span>
                    <span className="text-xs font-bold text-slate-600">
                      {analysis?.source?.condition || 'Analyzing...'}
                    </span>
                  </div>
                  {analysis?.source?.apparentTemperatureC !== undefined && (
                    <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                      Feels like {analysis.source.apparentTemperatureC}°C
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <CloudRain className="w-3.5 h-3.5 text-blue-500" />
                    <span>Rain: <strong>{analysis?.source?.rainfallMmPerHour ?? 0} mm/h</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Wind className="w-3.5 h-3.5 text-blue-500" />
                    <span>
                      Wind:{' '}
                      <strong>
                        {analysis?.source?.windSpeedKmH !== undefined
                          ? `${(analysis.source.windSpeedKmH / 3.6).toFixed(1)} m/s`
                          : '0 m/s'}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" />
                    <span>Humidity: <strong>{analysis?.source?.humidityPct ?? 0}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Eye className="w-3.5 h-3.5 text-blue-500" />
                    <span>Vis: <strong>{analysis?.source?.visibilityKm ?? 10} km</strong></span>
                  </div>
                </div>
              </div>

              {/* Upcoming Waypoint Card */}
              <div className="p-5 bg-white rounded-2xl border-2 border-blue-500 shadow-md space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 px-2.5 py-0.5 rounded-bl-lg bg-blue-600 text-white text-[9px] font-black uppercase tracking-wider">
                  Upcoming Corridor
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
                    Next Key Stop
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {analysis?.upcomingLocation?.forecastTime || 'Live'}
                  </span>
                </div>
                <div>
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <h3 className="text-lg font-black text-slate-900">
                      {analysis?.upcomingLocation?.locationName || 'Upcoming Stop'}
                    </h3>
                    {analysis?.upcomingLocation?.areaDetails && (
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-extrabold border border-blue-100">
                        {analysis.upcomingLocation.areaDetails}
                      </span>
                    )}
                  </div>
                  {analysis?.upcomingLocation?.distanceKm !== undefined && (
                    <div className="text-[10px] font-bold text-slate-500 mt-0.5">
                      {analysis.upcomingLocation.distanceKm} km away • ETA {analysis.upcomingLocation.etaMinutes} mins
                    </div>
                  )}
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-black text-blue-600">
                      {analysis?.upcomingLocation?.temperatureC !== undefined ? `${analysis.upcomingLocation.temperatureC}°C` : '--'}
                    </span>
                    <span className="text-xs font-bold text-slate-700">
                      {analysis?.upcomingLocation?.condition || 'Analyzing...'}
                    </span>
                  </div>
                  {analysis?.upcomingLocation?.apparentTemperatureC !== undefined && (
                    <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                      Feels like {analysis.upcomingLocation.apparentTemperatureC}°C
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <CloudRain className="w-3.5 h-3.5 text-blue-500" />
                    <span>Rain: <strong>{analysis?.upcomingLocation?.rainfallMmPerHour ?? 0} mm/h</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Wind className="w-3.5 h-3.5 text-blue-500" />
                    <span>
                      Wind:{' '}
                      <strong>
                        {analysis?.upcomingLocation?.windSpeedKmH !== undefined
                          ? `${(analysis.upcomingLocation.windSpeedKmH / 3.6).toFixed(1)} m/s`
                          : '0 m/s'}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" />
                    <span>Humidity: <strong>{analysis?.upcomingLocation?.humidityPct ?? 0}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Eye className="w-3.5 h-3.5 text-blue-500" />
                    <span>Vis: <strong>{analysis?.upcomingLocation?.visibilityKm ?? 10} km</strong></span>
                  </div>
                </div>
              </div>

              {/* Destination Card */}
              <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
                    Destination Weather
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {analysis?.destination?.forecastTime || 'Live'}
                  </span>
                </div>
                <div>
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <h3 className="text-lg font-black text-slate-900">
                      {analysis?.destination?.locationName || activeDestination}
                    </h3>
                    {analysis?.destination?.areaDetails && (
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-extrabold border border-blue-100">
                        {analysis.destination.areaDetails}
                      </span>
                    )}
                  </div>
                  {analysis?.route?.distanceKm !== undefined && (
                    <div className="text-[10px] font-bold text-slate-500 mt-0.5">
                      {analysis.route.distanceKm} km total • {Math.round(analysis.route.durationMinutes / 60)}h {Math.round(analysis.route.durationMinutes % 60)}m
                    </div>
                  )}
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-black text-slate-900">
                      {analysis?.destination?.temperatureC !== undefined ? `${analysis.destination.temperatureC}°C` : '--'}
                    </span>
                    <span className="text-xs font-bold text-slate-600">
                      {analysis?.destination?.condition || 'Analyzing...'}
                    </span>
                  </div>
                  {analysis?.destination?.apparentTemperatureC !== undefined && (
                    <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                      Feels like {analysis.destination.apparentTemperatureC}°C
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <CloudRain className="w-3.5 h-3.5 text-blue-500" />
                    <span>Rain: <strong>{analysis?.destination?.rainfallMmPerHour ?? 0} mm/h</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Wind className="w-3.5 h-3.5 text-blue-500" />
                    <span>
                      Wind:{' '}
                      <strong>
                        {analysis?.destination?.windSpeedKmH !== undefined
                          ? `${(analysis.destination.windSpeedKmH / 3.6).toFixed(1)} m/s`
                          : '0 m/s'}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" />
                    <span>Humidity: <strong>{analysis?.destination?.humidityPct ?? 0}%</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Eye className="w-3.5 h-3.5 text-blue-500" />
                    <span>Vis: <strong>{analysis?.destination?.visibilityKm ?? 10} km</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 2 – LIVE ROUTE MAP
          ================================================== */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Live Route Vector Map
            </h2>
            <SimpleMap
              sourceName={analysis?.source?.locationName || activeSource}
              destinationName={analysis?.destination?.locationName || activeDestination}
              upcomingName={analysis?.upcomingLocation?.locationName || 'Upcoming Point'}
              routeCoordinates={analysis?.route?.routeCoordinates || null}
              riskLevel={analysis?.riskAssessment?.level || 'LOW'}
              currentSpeedKmH={analysis?.journeyTelemetry?.currentSpeedKmH || 55}
              lastUpdate={analysis?.journeyTelemetry?.lastUpdate || 'Live GPS Sync'}
              routeStatus={analysis?.journeyTelemetry?.routeStatus || 'On Schedule • Normal Operations'}
            />
          </section>

          {/* ==================================================
              SECTION: INTERMEDIATE CORRIDOR STOPS & AREA WEATHER
          ================================================== */}
          {analysis?.weatherSamples && analysis.weatherSamples.length > 2 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-blue-500" />
                  <span>Intermediate Corridor Stops &amp; Area Weather</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold">
                    {analysis.weatherSamples.slice(1, -1).length} Waypoints Monitored
                  </span>
                </h2>
                <span className="text-[11px] text-slate-500 font-semibold">
                  En route between {analysis.source?.locationName} &amp; {analysis.destination?.locationName}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {analysis.weatherSamples.slice(1, -1).map((sample, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
                        <Navigation className="w-3 h-3" /> Stop {idx + 1} Along Highway
                      </span>
                      {sample.distanceKm !== undefined && sample.distanceKm > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold">
                          {sample.distanceKm} km • ~{sample.etaMinutes ?? Math.round(sample.distanceKm * 0.9)} mins
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-base font-black text-slate-900">
                        {sample.locationName}
                      </h3>
                      {sample.areaDetails && (
                        <p className="text-[11px] font-semibold text-blue-600 mt-0.5">
                          {sample.areaDetails}
                        </p>
                      )}
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-2xl font-black text-slate-900">
                          {sample.temperatureC !== undefined ? `${sample.temperatureC}°C` : '--'}
                        </span>
                        <span className="text-xs font-bold text-slate-700">
                          {sample.condition || 'Clear Sky'}
                        </span>
                      </div>
                      {sample.apparentTemperatureC !== undefined && (
                        <div className="text-[10px] text-slate-400 font-medium">
                          Feels like {sample.apparentTemperatureC}°C
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                        <CloudRain className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>Rain: <strong>{sample.rainfallMmPerHour ?? 0} mm/h</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                        <Wind className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>
                          Wind:{' '}
                          <strong>
                            {sample.windSpeedKmH !== undefined
                              ? `${(sample.windSpeedKmH / 3.6).toFixed(1)} m/s`
                              : '0 m/s'}
                          </strong>
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                        <Droplets className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>Humidity: <strong>{sample.humidityPct ?? 0}%</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                        <Eye className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>Vis: <strong>{sample.visibilityKm ?? 10} km</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ==================================================
              SECTION 3 – DETERMINISTIC RISK ASSESSMENT
          ================================================== */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Dynamic Risk Assessment Engine
            </h2>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Calculated Risk Score: {analysis?.riskAssessment?.score ?? 0} / 100
                  </span>
                  <h3 className="text-xl font-black text-slate-900">
                    Overall Corridor Safety Status
                  </h3>
                </div>
                <RiskBadge level={analysis?.riskAssessment?.level || 'LOW'} size="lg" />
              </div>

              {/* Explainable Reasons */}
              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Deterministic Factors & Observations:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(analysis?.riskAssessment?.reasons || ['Clear roadway conditions', 'Optimal road visibility']).map((reason, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span className="text-slate-800 font-semibold">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================
              SECTION 4 – PASSENGER STOP SAFETY
          ================================================== */}
          <section className="space-y-2">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Passenger Stop Safety
            </h2>
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">
                    Upcoming Passenger Stop
                  </span>
                  <h3 className="text-xl font-black text-slate-900">
                    {analysis?.stopSafety?.stopName || 'Upcoming Transit Stop'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    <strong>12 Passengers</strong> • {Math.round((analysis?.route?.distanceKm || 100) * 0.35)} km away • Estimated Arrival in {Math.round((analysis?.route?.durationMinutes || 60) * 0.35)} mins
                  </p>
                </div>

                <div
                  className={`px-3.5 py-1.5 rounded-full border text-xs font-black flex items-center gap-1.5 ${
                    analysis?.stopSafety?.riskLevel === 'LOW'
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-red-100 text-red-800 border-red-300'
                  }`}
                >
                  {analysis?.stopSafety?.riskLevel === 'LOW' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  )}
                  <span>
                    {analysis?.stopSafety?.riskLevel === 'LOW'
                      ? 'Safe Platform Access'
                      : 'Weather Caution Required'}
                  </span>
                </div>
              </div>

              {/* View Stop Safety Details Button */}
              <div className="pt-3 border-t border-slate-100 flex justify-end">
                <Link
                  href={`/driver/stops?source=${encodeURIComponent(activeSource)}&destination=${encodeURIComponent(activeDestination)}`}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs transition-colors inline-flex items-center gap-2 shadow-xs"
                >
                  <span>View Stop Safety Analysis</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
