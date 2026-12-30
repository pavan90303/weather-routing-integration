'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { MobileNav } from '../../../components/layout/MobileNav';
import { RiskBadge } from '../../../components/safety/RiskBadge';
import { AlertTriangle, ArrowLeft } from 'lucide-react';

export default function AlertsPage() {
  const router = useRouter();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const alerts = [
    {
      id: 'ALT-1',
      title: 'Rain & Curb Water Accumulation Warning',
      location: 'Pine Crest Junction (Stop #4)',
      time: 'ETA 16:15',
      risk: 'HIGH' as const,
      message: 'High precipitation intensity expected around arrival. Curb water accumulation predicted.',
    },
    {
      id: 'ALT-2',
      title: 'Patchy Fog Advisory',
      location: 'Silverwood Mountain Pass',
      time: 'ETA 15:42',
      risk: 'MEDIUM' as const,
      message: 'Visibility reduced on mountain curves. Maintain safe braking distance.',
    },
  ];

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

          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Safety Alerts
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Active route hazard advisories and weather alerts
            </p>
          </div>

          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400">#{alert.id} • {alert.time}</span>
                    <h3 className="font-extrabold text-slate-900 text-base">{alert.title}</h3>
                    <p className="text-xs text-blue-700 font-bold">{alert.location}</p>
                  </div>
                  <RiskBadge level={alert.risk} size="sm" />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{alert.message}</p>
              </div>
            ))}
          </div>
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
