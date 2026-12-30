'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { MobileNav } from '../../../components/layout/MobileNav';
import { SimpleMap } from '../../../components/maps/SimpleMap';
import { smartBusApi } from '../../../services/api';
import { RouteAnalysisResponse } from '../../../types';
import { ArrowLeft } from 'lucide-react';

export default function RoutePage() {
  const router = useRouter();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [analysis, setAnalysis] = useState<RouteAnalysisResponse | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await smartBusApi.analyzeRoute('Chennai', 'Coimbatore');
        setAnalysis(data);
      } catch (err) {
        console.error('[ROUTE PAGE] Error loading live route:', err);
      }
    }
    load();
  }, []);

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
              Live Route Map
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Visual route tracking for {analysis?.source?.locationName || 'Chennai'} to {analysis?.destination?.locationName || 'Coimbatore'}
            </p>
          </div>

          <SimpleMap
            sourceName={analysis?.source?.locationName || 'Chennai'}
            destinationName={analysis?.destination?.locationName || 'Coimbatore'}
            upcomingName={analysis?.upcomingLocation?.locationName || 'Upcoming Point'}
            routeCoordinates={analysis?.route?.routeCoordinates || null}
            riskLevel={analysis?.riskAssessment?.level || 'LOW'}
            currentSpeedKmH={analysis?.journeyTelemetry?.currentSpeedKmH || 55}
            lastUpdate={analysis?.journeyTelemetry?.lastUpdate || 'Live GPS Sync'}
            routeStatus={analysis?.journeyTelemetry?.routeStatus || 'On Schedule • Clear Route'}
          />
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
