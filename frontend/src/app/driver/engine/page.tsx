'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { MobileNav } from '../../../components/layout/MobileNav';
import {
  ArrowLeft,
  Gauge,
  RotateCw,
  Thermometer,
  CheckCircle2,
  Sliders,
  Activity,
  ShieldCheck,
  Cpu,
} from 'lucide-react';

export default function EnginePerformancePage() {
  const router = useRouter();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Fixed default engine telemetry parameters as requested
  const engineParameters = [
    {
      id: 'vehicle-speed',
      title: 'Vehicle Speed',
      value: '58 km/h',
      status: 'Cruising Velocity',
      icon: Gauge,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
      badge: 'Normal',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'engine-rpm',
      title: 'Engine RPM',
      value: '1,850 RPM',
      status: 'Optimal Operating Band',
      icon: RotateCw,
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-100',
      badge: 'Normal',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'coolant-temp',
      title: 'Coolant Temperature',
      value: '86 °C',
      status: 'Optimal Operating Range',
      icon: Thermometer,
      iconColor: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-100',
      badge: 'Optimal',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'diagnostic-trouble',
      title: 'Diagnostic Trouble',
      value: 'No Trouble Detected',
      status: 'DTC Fault Codes: 0',
      icon: CheckCircle2,
      iconColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100',
      badge: 'Clear',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 'throttle-position',
      title: 'Throttle Position',
      value: '32%',
      status: 'Partial Throttle Flow',
      icon: Sliders,
      iconColor: 'text-sky-600',
      bgColor: 'bg-sky-50',
      borderColor: 'border-sky-100',
      badge: 'Eco Mode',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'engine-load',
      title: 'Engine Load',
      value: '46%',
      status: 'Moderate Cruising Load',
      icon: Activity,
      iconColor: 'text-violet-600',
      bgColor: 'bg-violet-50',
      borderColor: 'border-violet-100',
      badge: 'Stable',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans pb-16 lg:pb-0">
      {/* Sidebar */}
      <Sidebar
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <TopNavbar onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl w-full mx-auto">
          {/* Top Bar with Navigation Back Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => router.push('/driver/dashboard')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Back to Dashboard</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Vehicle Engine Status: Normal
              </span>
            </div>
          </div>

          {/* Section Header */}
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <Gauge className="w-6 h-6 text-blue-600" />
              <span>Engine Performance</span>
            </h1>
            <p className="text-xs text-slate-500 font-semibold">
              Vehicle Engine Status
            </p>
          </div>

          {/* 6 Clean Dashboard Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {engineParameters.map((param) => {
              const Icon = param.icon;
              return (
                <div
                  key={param.id}
                  className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-xl ${param.bgColor} ${param.iconColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${param.badgeColor}`}>
                      {param.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      {param.title}
                    </span>
                    <div className="text-3xl font-black text-slate-900 mt-1 tracking-tight">
                      {param.value}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">
                      {param.status}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 font-mono">
                      FIXED
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* System Diagnostic Status Card */}
          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">
                    Powertrain &amp; Engine Diagnostic Channel
                  </h3>
                  <p className="text-xs text-slate-500">
                    Engine parameters maintained at standard baseline configuration.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>All Engine Channels Within Safe Limits</span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav />
    </div>
  );
}
