'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { TrafficCard } from '../../../components/cards/TrafficCard';
import { smartBusApi } from '../../../services/api';
import { TrafficSegment } from '../../../types';
import { MapPin, Clock, AlertTriangle, TrendingUp, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function TrafficPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [segments, setSegments] = useState<TrafficSegment[]>([]);

  useEffect(() => {
    async function loadData() {
      const data = await smartBusApi.getTrafficSegments();
      setSegments(data);
    }
    loadData();
  }, []);

  const totalDelay = segments.reduce((sum, s) => sum + s.delayMins, 0);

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
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <MapPin className="w-6 h-6 text-blue-600" />
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Traffic Intelligence Ahead
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Real-time segment congestion analysis and delay estimation for proactive route management
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>Cumulative Route Delay: +{totalDelay} Mins</span>
            </div>
          </div>

          {/* Traffic Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Clear Segments</span>
              <p className="text-2xl font-black text-emerald-600">2 Segments</p>
              <span className="text-xs text-slate-500">Normal highway speed</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Moderate Traffic</span>
              <p className="text-2xl font-black text-amber-600">1 Segment</p>
              <span className="text-xs text-slate-500">Maintenance single lane (+7m)</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card">
              <span className="text-[10px] font-bold text-slate-400 uppercase">High Congestion</span>
              <p className="text-2xl font-black text-red-600">1 Segment</p>
              <span className="text-xs text-slate-500">Water overflow queue (+14m)</span>
            </div>
          </div>

          {/* Segment Cards List */}
          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              Upcoming Route Segments Breakdown
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {segments.map((segment) => (
                <TrafficCard key={segment.id} segment={segment} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
