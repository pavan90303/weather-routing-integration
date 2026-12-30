'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { RiskBadge } from '../../../components/safety/RiskBadge';
import { smartBusApi } from '../../../services/api';
import { PassengerStop, AlternativeStop } from '../../../types';
import { ShieldCheck, ShieldAlert, CloudRain, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function PassengerStopSafetyPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [stops, setStops] = useState<PassengerStop[]>([]);

  useEffect(() => {
    async function loadData() {
      const data = await smartBusApi.getPassengerStops();
      setStops(data);
    }
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <Sidebar
        role="PASSENGER"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <TopNavbar
          onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          currentRole="PASSENGER"
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-5xl w-full mx-auto">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Passenger Stop Safety Index
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Check safety status, weather at arrival, and shelter availability for all route stops
            </p>
          </div>

          <div className="space-y-4">
            {stops.map((stop) => (
              <div
                key={stop.id}
                className={`p-6 rounded-2xl border transition-all ${
                  stop.isUnsafe
                    ? 'bg-red-50/40 border-red-200 shadow-md'
                    : 'bg-white border-slate-200 shadow-card'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-lg font-black text-slate-900">{stop.stopName}</h3>
                    <p className="text-xs text-slate-500">
                      ETA {stop.expectedArrival} • {stop.affectedPassengerCount} Passengers Affected
                    </p>
                  </div>
                  <RiskBadge status={stop.safetyStatus} size="md" />
                </div>

                <p className="text-xs text-slate-700 mb-4">{stop.riskDescription}</p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-50 text-xs mb-4">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Weather at Arrival</span>
                    <span className="font-bold text-slate-900">{stop.weatherCondition}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Accessibility</span>
                    <span className="font-bold text-slate-900">{stop.roadAccessibility.replace('_', ' ')}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Distance</span>
                    <span className="font-bold text-slate-900">{stop.distanceKmFromBus} km ahead</span>
                  </div>
                </div>

                {stop.isUnsafe && (
                  <div className="pt-2 border-t border-slate-200 flex justify-end">
                    <Link
                      href="/passenger/dashboard"
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow transition-all flex items-center gap-1.5"
                    >
                      <span>Review Alternative Stop Recommendation</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
