'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { RiskBadge } from '../../../components/safety/RiskBadge';
import { ArrowLeft, ShieldAlert } from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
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
              onClick={() => router.push('/')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>Back to Home</span>
            </button>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Admin Fleet Overview
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Centralized fleet status and system safety monitoring
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-sm font-extrabold text-slate-900">Active Fleet Summary</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-bold uppercase text-[10px]">Active Buses</span>
                <p className="text-lg font-black text-slate-900">12 Units</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-bold uppercase text-[10px]">Active Routes</span>
                <p className="text-lg font-black text-blue-600">8 Routes</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-bold uppercase text-[10px]">Active Alerts</span>
                <p className="text-lg font-black text-amber-600">2 Active</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-bold uppercase text-[10px]">Safety Status</span>
                <p className="text-lg font-black text-emerald-600">Nominal</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
