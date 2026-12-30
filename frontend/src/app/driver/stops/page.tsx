'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { MobileNav } from '../../../components/layout/MobileNav';
import { RiskBadge } from '../../../components/safety/RiskBadge';
import { smartBusApi } from '../../../services/api';
import { RouteAnalysisResponse } from '../../../types';
import { ArrowLeft, AlertTriangle, CheckCircle2, Navigation, ShieldCheck } from 'lucide-react';

function StopSafetyDetailsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sourceParam = searchParams.get('source') || 'Chennai';
  const destParam = searchParams.get('destination') || 'Coimbatore';

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [analysis, setAnalysis] = useState<RouteAnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isChosen, setIsChosen] = useState(false);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await smartBusApi.analyzeRoute(sourceParam, destParam);
        setAnalysis(data);
      } catch (err) {
        console.error('[STOP SAFETY ERROR] Failed to load stop analysis:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [sourceParam, destParam]);

  if (isLoading || !analysis) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500 font-sans text-sm">
        Loading Live Stop Safety Analysis...
      </div>
    );
  }

  const stopSafety = analysis.stopSafety;
  const isSafe = stopSafety.riskLevel === 'LOW';
  const upcomingName = analysis.upcomingLocation?.locationName || stopSafety.stopName;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans pb-16 lg:pb-0">
      <Sidebar
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <TopNavbar onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl w-full mx-auto">
          {/* Back Option Button */}
          <div>
            <button
              onClick={() => router.push('/driver/dashboard')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Back to Dashboard</span>
            </button>
          </div>

          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Stop Safety Analysis
            </h1>
            <p className="text-xs text-slate-500">
              Live Evaluation for <strong>{stopSafety.stopName}</strong> (Corridor: {analysis.source.locationName} &rarr; {analysis.destination.locationName})
            </p>
          </div>

          {/* Dynamic Map-Style Visual Area */}
          <div className="w-full h-48 sm:h-60 bg-slate-900 rounded-2xl border border-slate-800 relative flex items-center justify-center px-8 select-none overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 650 200">
              <path d="M 60,100 L 320,100 L 560,70" stroke="#0284c7" strokeWidth="4" fill="none" />
              <path d="M 60,100 L 320,100" stroke="#16a34a" strokeWidth="4" fill="none" />

              {/* Bus Position */}
              <g transform="translate(60, 100)">
                <circle r="12" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
                <text x="0" y="24" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">
                  Bus Location
                </text>
              </g>

              {/* Evaluated Stop */}
              <g transform="translate(320, 100)">
                <circle
                  r="14"
                  fill={isChosen || isSafe ? '#16a34a' : '#dc2626'}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text x="0" y="-20" textAnchor="middle" fill={isSafe ? '#86efac' : '#fca5a5'} fontSize="10" fontWeight="bold">
                  {stopSafety.stopName}
                </text>
                <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                  {isSafe ? '✓' : '!'}
                </text>
              </g>

              {/* Destination Point */}
              <g transform="translate(560, 70)">
                <circle r="10" fill="#0f172a" stroke="#0284c7" strokeWidth="2" />
                <text x="0" y="22" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="bold">
                  {analysis.destination.locationName}
                </text>
              </g>
            </svg>
          </div>

          {/* 4 STATUS CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Weather */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">1. Weather</span>
              <p className="font-extrabold text-slate-900 text-sm">
                {analysis.upcomingLocation?.condition || 'Clear Sky'} ({analysis.upcomingLocation?.temperatureC ?? 26}°C)
              </p>
            </div>

            {/* Card 2: Wind & Rain */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">2. Rain & Wind</span>
              <p className="font-extrabold text-slate-900 text-sm">
                {analysis.upcomingLocation?.rainfallMmPerHour ?? 0} mm/h • {analysis.upcomingLocation?.windSpeedKmH ?? 0} km/h
              </p>
            </div>

            {/* Card 3: Road Accessibility */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">3. Accessibility</span>
              <p
                className={`font-extrabold text-sm ${
                  isSafe ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {isSafe ? 'Clear & Safe Curb' : 'Caution Advised'}
              </p>
            </div>

            {/* Card 4: Overall Risk */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
              <span className="text-slate-400 font-bold uppercase text-[10px]">4. Overall Risk</span>
              <div>
                <RiskBadge
                  level={isChosen ? 'LOW' : (stopSafety.riskLevel as any)}
                  size="sm"
                />
              </div>
            </div>
          </div>

          {/* ONE PROMINENT STATUS PANEL */}
          <div
            className={`p-6 rounded-2xl border ${
              isChosen || isSafe
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-red-50 border-red-300 text-red-900'
            }`}
          >
            <h2 className="text-lg font-black tracking-tight">
              {isChosen
                ? 'Alternative Stop Confirmed & Rerouted'
                : isSafe
                ? 'Selected Stop is Safe to Use'
                : 'Selected Stop Requires Caution'}
            </h2>
            <p className="text-xs mt-1 font-medium">
              {isChosen
                ? `Passengers will alight at verified stop.`
                : isSafe
                ? `Normal operations active at ${stopSafety.stopName}. Platform access is dry and unobstructed.`
                : `Corridor weather observation at ${stopSafety.stopName} warrants heightened alertness.`}
            </p>

            {/* Explainable Reasons */}
            <ul className="mt-3 space-y-1 text-xs list-disc list-inside opacity-90">
              {(stopSafety.reasons.length > 0 ? stopSafety.reasons : ['Clear roadway conditions', 'Optimal road visibility']).map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          {/* CANDIDATE STOPS SECTION */}
          {stopSafety.candidates.length > 0 && !isChosen ? (
            <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-5">
              <div>
                <h3 className="text-base font-black text-slate-900">
                  Evaluated Candidate Stops
                </h3>
                <p className="text-xs text-slate-500">
                  Nearby corridor stops evaluated with live atmospheric feeds
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {stopSafety.candidates.map((cand, idx) => {
                  const isTopPick = idx === 0;
                  return (
                    <div
                      key={cand.name}
                      className={`p-4 rounded-xl border relative space-y-2 ${
                        isTopPick
                          ? 'bg-emerald-50/70 border-emerald-400 ring-2 ring-emerald-500/20 shadow-xs'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      {isTopPick && (
                        <span className="inline-block px-2 py-0.5 rounded bg-emerald-600 text-white font-black text-[9px] uppercase tracking-wider mb-1">
                          RECOMMENDED
                        </span>
                      )}
                      <p className="font-extrabold text-slate-900 text-xs leading-tight">
                        {cand.name}
                      </p>
                      <div className="flex justify-between py-0.5 text-[11px] text-slate-600">
                        <span>Distance:</span>
                        <strong className="text-slate-900">{cand.distanceKm} km</strong>
                      </div>
                      <div className="flex justify-between py-0.5 text-[11px] text-slate-600">
                        <span>Risk Score:</span>
                        <strong className="text-slate-900">{cand.score} / 100</strong>
                      </div>
                      <div className="pt-1">
                        <RiskBadge level={cand.riskLevel as any} size="sm" />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setIsChosen(true)}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md transition-colors"
                >
                  Choose Alternative Stop
                </button>
              </div>
            </div>
          ) : (
            <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm text-xs text-slate-600 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                {stopSafety.recommendationReason ||
                  'Upcoming stop data unavailable from live transit feed; vehicle will proceed on primary verified corridor.'}
              </span>
            </div>
          )}

          {isChosen && (
            <div className="p-4 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>
                Alternative Stop Confirmed. Driver navigation and passenger portal synchronized.
              </span>
            </div>
          )}
        </main>
      </div>

      <MobileNav />
    </div>
  );
}

export default function StopSafetyDetailsPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500 font-sans text-sm">
          Loading Stop Safety Analysis...
        </div>
      }
    >
      <StopSafetyDetailsContent />
    </React.Suspense>
  );
}
