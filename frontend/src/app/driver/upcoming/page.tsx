'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { UpcomingLocationCard } from '../../../components/cards/UpcomingLocationCard';
import { RiskBadge } from '../../../components/safety/RiskBadge';
import { smartBusApi } from '../../../services/api';
import { UpcomingLocation } from '../../../types';
import { Compass, CloudRain, Clock, MapPin, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';

export default function UpcomingLocationPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [upcomingLocations, setUpcomingLocations] = useState<UpcomingLocation[]>([]);

  useEffect(() => {
    async function loadData() {
      const up = await smartBusApi.getUpcomingLocations();
      setUpcomingLocations(up);
    }
    loadData();
  }, []);

  const featured = upcomingLocations[0];
  const restLocations = upcomingLocations.slice(1);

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
              <Compass className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Upcoming Location Intelligence
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Advance analysis of route locations before arrival to ensure proactive hazard preparation
            </p>
          </div>

          {/* Featured Next Location Analysis */}
          {featured && (
            <section className="space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900">
                Primary Immediate Location Analysis
              </h2>
              <UpcomingLocationCard location={featured} isFeatured={true} />
            </section>
          )}

          {/* 10. UPCOMING CONDITIONS TIMELINE */}
          <section className="p-6 bg-white rounded-2xl border border-slate-200 shadow-card space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">Upcoming Conditions Timeline</h2>
              <p className="text-xs text-slate-500">
                Sequential progression of environmental and traffic conditions along the journey
              </p>
            </div>

            {/* Timeline Horizontal Layout */}
            <div className="relative py-4 overflow-x-auto">
              <div className="min-w-[700px] flex items-center justify-between gap-4">
                {/* Stage 1: Current Bus Location */}
                <div className="flex-1 p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-blue-700 uppercase">CURRENT LOCATION</span>
                    <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold text-[10px]">NOW (15:28)</span>
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Pine Hill Mile 34</h4>
                  <div className="text-slate-600 space-y-1">
                    <p>Weather: <strong>Clear (20°C)</strong></p>
                    <p>Traffic: <strong>Low Congestion</strong></p>
                  </div>
                  <RiskBadge level="LOW" size="sm" />
                </div>

                <div className="text-slate-300 text-lg font-bold">&rarr;</div>

                {/* Stage 2: Silverwood Pass */}
                <div className="flex-1 p-4 rounded-xl bg-amber-50/50 border border-amber-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-amber-700 uppercase">NEXT LOCATION</span>
                    <span className="font-bold text-slate-700">15:42 (14 km)</span>
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Silverwood Mountain Pass</h4>
                  <div className="text-slate-600 space-y-1">
                    <p>Weather: <strong>Light Rain & Fog</strong></p>
                    <p>Traffic: <strong>Low (+2 min delay)</strong></p>
                  </div>
                  <RiskBadge level="MEDIUM" size="sm" />
                </div>

                <div className="text-slate-300 text-lg font-bold">&rarr;</div>

                {/* Stage 3: Pine Crest Junction */}
                <div className="flex-1 p-4 rounded-xl bg-red-50/50 border border-red-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-red-700 uppercase">HIGH RISK ZONE</span>
                    <span className="font-bold text-slate-700">16:15 (32 km)</span>
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Pine Crest Junction</h4>
                  <div className="text-slate-600 space-y-1">
                    <p>Weather: <strong>Heavy Downpour</strong></p>
                    <p>Traffic: <strong>High (+14 min delay)</strong></p>
                  </div>
                  <RiskBadge level="HIGH" size="sm" />
                </div>

                <div className="text-slate-300 text-lg font-bold">&rarr;</div>

                {/* Stage 4: Destination */}
                <div className="flex-1 p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-emerald-700 uppercase">DESTINATION</span>
                    <span className="font-bold text-slate-700">17:30 (131 km)</span>
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Highland Valley Terminal</h4>
                  <div className="text-slate-600 space-y-1">
                    <p>Weather: <strong>Partly Cloudy</strong></p>
                    <p>Traffic: <strong>Clear Expressway</strong></p>
                  </div>
                  <RiskBadge level="LOW" size="sm" />
                </div>
              </div>
            </div>
          </section>

          {/* Remaining Upcoming Locations Grid */}
          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Subsequent Upcoming Route Locations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {restLocations.map((loc) => (
                <UpcomingLocationCard key={loc.id} location={loc} isFeatured={false} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
