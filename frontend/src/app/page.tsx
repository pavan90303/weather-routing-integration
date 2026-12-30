'use client';

import React from 'react';
import Link from 'next/link';
import {
  Bus,
  Navigation,
  CloudRain,
  Users,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-white">
              <Bus className="w-6 h-6" />
            </div>
            <span className="font-black text-slate-900 text-lg tracking-tight">
              SMART BUS
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
            <Link href="/" className="text-blue-600">Home Hub</Link>
            <Link href="/driver/dashboard" className="hover:text-slate-900">Driver</Link>
            <Link href="/driver/weather" className="hover:text-slate-900">Route Weather</Link>
            <Link href="/driver/stops" className="hover:text-slate-900">Stop Safety</Link>
            <Link href="/driver/route" className="hover:text-slate-900">Route Map</Link>
            <Link href="/passenger/dashboard" className="hover:text-slate-900">Passenger</Link>
            <Link href="/admin/dashboard" className="hover:text-slate-900">Fleet Admin</Link>
            <a href="/api/verify-apis" target="_blank" rel="noreferrer" className="text-emerald-700 hover:text-emerald-900 font-extrabold flex items-center gap-1">
              Verify APIs ↗
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/driver/dashboard"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs transition-colors shadow-xs"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Title, Subtitle, Buttons */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                  Smarter Routes. <br />
                  <span className="text-blue-400">Safer Journeys.</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                  Advance route intelligence and passenger safety information for safer bus travel.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                  <Link
                    href="/driver/dashboard"
                    className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs sm:text-sm shadow-lg transition-all flex items-center gap-2"
                  >
                    <span>Driver Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/driver/stops"
                    className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg transition-all flex items-center gap-2"
                  >
                    <span>Stop Safety Analysis</span>
                  </Link>

                  <Link
                    href="/passenger/dashboard"
                    className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-black text-xs sm:text-sm border border-slate-700 transition-all"
                  >
                    <span>Passenger View</span>
                  </Link>

                  <Link
                    href="/admin/dashboard"
                    className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-xs sm:text-sm border border-slate-800 transition-all"
                  >
                    <span>Fleet Admin</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Route Illustration */}
              <div className="lg:col-span-5">
                <div className="p-6 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-blue-400">
                      LIVE ROUTE CORRIDOR INTELLIGENCE
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                      Live Transit Telemetry
                    </span>
                  </div>

                  {/* Route Illustration Graphic */}
                  <div className="w-full h-48 bg-slate-950 rounded-2xl border border-slate-800 relative flex items-center justify-between px-6">
                    {/* Route Line */}
                    <div className="absolute left-10 right-10 h-1.5 bg-blue-600/40 rounded-full" />
                    <div className="absolute left-10 right-1/2 h-1.5 bg-emerald-500 rounded-full" />

                    {/* Bus Icon Marker */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg border-2 border-white">
                        <Bus className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-blue-400 mt-1">BUS (En Route)</span>
                    </div>

                    {/* Upcoming Marker */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full bg-slate-800 text-amber-400 flex items-center justify-center border border-amber-400 shadow-md">
                        <Navigation className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-300 mt-1">Upcoming Stop</span>
                    </div>

                    {/* Safety Warning Marker */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-400 mt-1">Live Monitored</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards Section - ONLY 4 Cards */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight text-center mb-10">
              Core Proactive Safety Features
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1 */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="p-3 rounded-xl bg-blue-50 text-blue-600 w-fit">
                  <Navigation className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900">1. Route Intelligence</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Evaluates upcoming route locations before the bus reaches them to anticipate conditions.
                </p>
              </div>

              {/* Card 2 */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="p-3 rounded-xl bg-sky-50 text-sky-600 w-fit">
                  <CloudRain className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900">2. Weather & Traffic</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Monitors weather forecasts at expected arrival time and traffic congestion ahead.
                </p>
              </div>

              {/* Card 3 */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 w-fit">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900">3. Passenger Stop Safety</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Verifies drop-off point curb safety and recommends dry alternative stops when unsafe.
                </p>
              </div>

              {/* Card 4 */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="p-3 rounded-xl bg-red-50 text-red-600 w-fit">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900">4. Safety Alerts</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Delivers clear advance alerts for rain, flooding, visibility, and road hazards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* All System Views Directory */}
        <section className="py-14 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
                Combined System Hub
              </span>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                All Portals & Views In One Place
              </h2>
              <p className="text-xs text-slate-500 max-w-xl mx-auto">
                Quick 1-click access to every module across the driver cockpit, passenger safety view, and backend services.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Link 1: Driver Dashboard */}
              <Link
                href="/driver/dashboard"
                className="group p-5 rounded-2xl border border-slate-200 hover:border-blue-500 bg-slate-50/60 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[10px] font-bold">
                      DRIVER
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    Driver Main Dashboard
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Live telemetry, dynamic upcoming corridor preview, real-time vector map, and deterministic safety metrics.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-blue-600 mt-4 inline-flex items-center gap-1">
                  Open Dashboard &rarr;
                </span>
              </Link>

              {/* Link 2: Stop Safety Details */}
              <Link
                href="/driver/stops"
                className="group p-5 rounded-2xl border border-slate-200 hover:border-amber-500 bg-slate-50/60 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">
                      SAFETY ENGINE
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-amber-700 transition-colors">
                    Stop Safety & Candidate Ranking
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Deterministic curb safety scoring, explainable reasons, and dynamic stop safety evaluation.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-amber-700 mt-4 inline-flex items-center gap-1">
                  View Analysis &rarr;
                </span>
              </Link>

              {/* Link 3: Passenger Dashboard */}
              <Link
                href="/passenger/dashboard"
                className="group p-5 rounded-2xl border border-slate-200 hover:border-emerald-500 bg-slate-50/60 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      PASSENGER
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                    Passenger Safety Portal
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Passenger journey view with live weather at drop-off point and alternative stop confirmation.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 mt-4 inline-flex items-center gap-1">
                  Open Passenger View &rarr;
                </span>
              </Link>

              {/* Link 4: Live Route Map */}
              <Link
                href="/driver/route"
                className="group p-5 rounded-2xl border border-slate-200 hover:border-blue-500 bg-slate-50/60 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-800 text-[10px] font-bold">
                      NAVIGATION
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    Interactive Live Route
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Full route vector map with completed, current, and upcoming waypoints along driving corridors.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-blue-600 mt-4 inline-flex items-center gap-1">
                  Explore Route &rarr;
                </span>
              </Link>

              {/* Link 5: Safety Alerts */}
              <Link
                href="/driver/alerts"
                className="group p-5 rounded-2xl border border-slate-200 hover:border-red-500 bg-slate-50/60 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-800 text-[10px] font-bold">
                      HAZARDS
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-red-700 transition-colors">
                    Safety & Hazard Advisories
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Verified real-time alerts for localized flash flooding, waterlogging, and driver recommended actions.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-red-700 mt-4 inline-flex items-center gap-1">
                  Check Alerts &rarr;
                </span>
              </Link>

              {/* Link 6: Fleet Admin */}
              <Link
                href="/admin/dashboard"
                className="group p-5 rounded-2xl border border-slate-200 hover:border-purple-500 bg-slate-50/60 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 text-[10px] font-bold">
                      ADMIN
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-purple-700 transition-colors">
                    Fleet Management Dashboard
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Fleet-wide operational overview, vehicle health status, active route telemetry, and driver logs.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-purple-700 mt-4 inline-flex items-center gap-1">
                  Open Fleet Admin &rarr;
                </span>
              </Link>

              {/* Link 7: Route Weather Forecast */}
              <Link
                href="/driver/weather"
                className="group p-5 rounded-2xl border border-slate-200 hover:border-sky-500 bg-slate-50/60 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 text-[10px] font-bold">
                      OPEN-METEO
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-sky-700 transition-colors">
                    Route Weather Forecast
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Arrival-calibrated temperature, rain probabilities, wind gusts, and visibility graphs along journey.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-sky-700 mt-4 inline-flex items-center gap-1">
                  View Weather Graphs &rarr;
                </span>
              </Link>

              {/* Link 8: Live API Verification */}
              <a
                href="/api/verify-apis"
                target="_blank"
                rel="noreferrer"
                className="group p-5 rounded-2xl border border-slate-200 hover:border-emerald-500 bg-slate-50/60 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      SYSTEM INTEGRATION
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-sm font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                    Live Cloud API Verification
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Direct live health testing of Open-Meteo Weather, Google Routes, Places, and Hazard feeds.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 mt-4 inline-flex items-center gap-1">
                  Run Live API Test ↗
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Minimal About Section */}
        <section id="about" className="py-12 bg-white border-t border-slate-200 text-center">
          <div className="max-w-3xl mx-auto px-4 space-y-2">
            <h3 className="text-lg font-extrabold text-slate-900">About Smart Bus</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Designed as a modern proactive route intelligence interface to enhance bus transit safety for drivers and passengers.
            </p>
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center text-xs">
        <p>© 2026 SMART BUS – Proactive Route Intelligence & Passenger Safety</p>
      </footer>
    </div>
  );
}
