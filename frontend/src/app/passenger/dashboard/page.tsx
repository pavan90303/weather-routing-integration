'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Bus, CheckCircle2, AlertTriangle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { smartBusApi } from '../../../services/api';
import { RouteAnalysisResponse } from '../../../types';
import { RiskBadge } from '../../../components/safety/RiskBadge';

function PassengerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sourceParam = searchParams.get('source') || 'Chennai';
  const destParam = searchParams.get('destination') || 'Coimbatore';

  const [analysis, setAnalysis] = useState<RouteAnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [acceptedAlternative, setAcceptedAlternative] = useState(false);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await smartBusApi.analyzeRoute(sourceParam, destParam);
        setAnalysis(data);
      } catch (err) {
        console.error('[PASSENGER ERROR] Failed to load journey analysis:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [sourceParam, destParam]);

  if (isLoading || !analysis) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500 font-sans text-sm">
        Loading Live Passenger Portal...
      </div>
    );
  }

  const stopSafety = analysis.stopSafety;
  const isSafe = stopSafety.riskLevel === 'LOW';
  const hasCandidates = stopSafety.candidates && stopSafety.candidates.length > 0;
  const recommendedStop = hasCandidates ? stopSafety.candidates[0] : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-12">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600 text-white">
              <Bus className="w-5 h-5" />
            </div>
            <span className="font-black text-slate-900 text-base">SMART BUS</span>
          </Link>

          <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Route Active
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Back Option Button */}
        <div>
          <button
            onClick={() => router.push('/')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 text-slate-500" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Page Title */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Passenger View
            </h1>
            <p className="text-xs text-slate-500">
              {analysis.source.locationName} &rarr; {analysis.upcomingLocation?.locationName || 'Upcoming Stop'} &rarr; {analysis.destination.locationName}
            </p>
          </div>
          <span className="text-xs text-slate-500 font-semibold">{analysis.journeyTelemetry.busId}</span>
        </div>

        {/* Journey Card */}
        <section className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Your Journey Information
          </h2>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-400 font-semibold block text-[10px] uppercase">
                Boarding Point
              </span>
              <span className="font-extrabold text-slate-900 text-sm">
                {analysis.source.locationName}
              </span>
            </div>

            <div>
              <span className="text-slate-400 font-semibold block text-[10px] uppercase">
                Drop-off Point
              </span>
              <span className="font-extrabold text-slate-900 text-sm">
                {acceptedAlternative && recommendedStop ? recommendedStop.name : stopSafety.stopName}
              </span>
            </div>

            <div>
              <span className="text-slate-400 font-semibold block text-[10px] uppercase">
                Current Bus Location
              </span>
              <span className="font-bold text-blue-700">
                Approaching {analysis.upcomingLocation?.locationName || 'Upcoming Stop'}
              </span>
            </div>

            <div>
              <span className="text-slate-400 font-semibold block text-[10px] uppercase">
                Estimated Arrival
              </span>
              <span className="font-extrabold text-slate-900 text-sm">
                {analysis.journeyTelemetry.estimatedArrival}
              </span>
            </div>
          </div>
        </section>

        {/* Drop-off Point Safety Card */}
        <section className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">Drop-off Point Safety</h2>
            <RiskBadge
              level={acceptedAlternative ? 'LOW' : (stopSafety.riskLevel as any)}
              size="sm"
            />
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Selected Drop Point:</span>
              <span className="font-bold text-slate-900">
                {acceptedAlternative && recommendedStop ? recommendedStop.name : stopSafety.stopName}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Live Weather at Drop:</span>
              <span className="font-bold text-slate-900">
                {analysis.upcomingLocation?.condition || 'Clear Sky'} ({analysis.upcomingLocation?.temperatureC ?? 26}°C)
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Rain & Wind:</span>
              <span className="font-bold text-slate-900">
                {analysis.upcomingLocation?.rainfallMmPerHour ?? 0} mm/h • {analysis.upcomingLocation?.windSpeedKmH ?? 0} km/h
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Safety Status:</span>
              <span
                className={`font-extrabold ${
                  acceptedAlternative || isSafe ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {acceptedAlternative || isSafe ? 'Safe Platform Access' : 'Weather Caution Required'}
              </span>
            </div>
          </div>
        </section>

        {/* Recommended Alternative Stop Card (When available and required) */}
        {!isSafe && hasCandidates && !acceptedAlternative && recommendedStop && (
          <section className="p-6 bg-amber-50 rounded-2xl border border-amber-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Recommended Alternative Stop
              </h2>
              <RiskBadge level={recommendedStop.riskLevel as any} size="sm" />
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-amber-100">
                <span className="text-amber-800">Alternative Stop Name:</span>
                <span className="font-bold text-slate-900">
                  {recommendedStop.name}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-amber-100">
                <span className="text-amber-800">Distance from Original:</span>
                <span className="font-bold text-slate-900">
                  {recommendedStop.distanceKm} km
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-amber-800">Risk Level:</span>
                <span className="font-bold text-emerald-700">
                  {recommendedStop.riskLevel} RISK (Score: {recommendedStop.score}/100)
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white border border-amber-200 text-xs text-amber-900">
              <strong>Why recommended: </strong> Lower precipitation intensity and dry curb accessibility.
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setAcceptedAlternative(true)}
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition-colors text-center"
              >
                Accept Alternative
              </button>
              <button
                onClick={() => alert('Continuing to scheduled stop.')}
                className="py-3 px-4 rounded-xl bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors"
              >
                Keep Current Stop
              </button>
            </div>
          </section>
        )}

        {acceptedAlternative && recommendedStop && (
          <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 font-bold text-xs flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            <span>Alternative Stop Accepted: {recommendedStop.name}.</span>
          </div>
        )}
      </main>
    </div>
  );
}

export default function PassengerDashboardPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500 font-sans text-sm">
          Loading Passenger Portal...
        </div>
      }
    >
      <PassengerContent />
    </React.Suspense>
  );
}
