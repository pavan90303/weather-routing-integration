'use client';

import React, { useState } from 'react';
import {
  Bus,
  Layers,
  CloudRain,
  AlertTriangle,
  Users,
  Maximize2,
  Navigation,
  MapPin,
  ShieldCheck,
  ShieldAlert,
  Zap,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { RiskBadge } from '../safety/RiskBadge';

interface RouteMapProps {
  currentSpeed?: number;
  lastGpsUpdateSec?: number;
  networkStatus?: string;
  onSelectStop?: (stopId: string) => void;
  interactiveControls?: boolean;
  heightClass?: string;
}

export const RouteMap: React.FC<RouteMapProps> = ({
  currentSpeed = 62,
  lastGpsUpdateSec = 3,
  networkStatus = 'SIM7600 4G LTE (Online)',
  onSelectStop,
  interactiveControls = true,
  heightClass = 'h-[420px] md:h-[480px]',
}) => {
  const [showTrafficLayer, setShowTrafficLayer] = useState(true);
  const [showWeatherLayer, setShowWeatherLayer] = useState(true);
  const [showSafetyLayer, setShowSafetyLayer] = useState(true);
  const [showStopsLayer, setShowStopsLayer] = useState(true);
  const [selectedPin, setSelectedPin] = useState<string | null>('stop-4');
  const [zoomLevel, setZoomLevel] = useState(1);

  const waypoints = [
    { id: 'start', label: 'Central Station', type: 'TERMINAL', status: 'SAFE', x: 80, y: 340, text: 'Origin (13:00)' },
    { id: 'stop-2', label: 'Metro Hub', type: 'COMPLETED', status: 'SAFE', x: 200, y: 280, text: 'Passed (13:45)' },
    { id: 'bus-pos', label: 'Pine Hill Mile 34', type: 'BUS', status: 'LOW', x: 340, y: 220, text: 'BUS HERE (62 km/h)' },
    { id: 'loc-1', label: 'Silverwood Pass', type: 'UPCOMING', status: 'MEDIUM', x: 480, y: 160, text: 'ETA 15:42 (14.2 km)' },
    { id: 'stop-4', label: 'Pine Crest Junction', type: 'UNSAFE_STOP', status: 'HIGH', x: 620, y: 240, text: 'STOP #4 (ETA 16:15)' },
    { id: 'alt-4a', label: 'Pine Crest North (Alt)', type: 'ALT_STOP', status: 'SAFE', x: 650, y: 180, text: 'RECOMMENDED SAFE STOP' },
    { id: 'loc-3', label: 'Oak Valley', type: 'UPCOMING', status: 'MEDIUM', x: 780, y: 150, text: 'ETA 16:45' },
    { id: 'dest', label: 'Highland Valley', type: 'TERMINAL', status: 'SAFE', x: 910, y: 100, text: 'Destination (17:30)' },
  ];

  return (
    <div className="relative w-full rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg select-none">
      {/* Map Control Bar Top */}
      {interactiveControls && (
        <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
          {/* Layer Toggle Chips */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/60 shadow-md">
            <button
              onClick={() => setShowTrafficLayer(!showTrafficLayer)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                showTrafficLayer
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Traffic</span>
            </button>

            <button
              onClick={() => setShowWeatherLayer(!showWeatherLayer)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                showWeatherLayer
                  ? 'bg-cyan-600 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <CloudRain className="w-3.5 h-3.5" />
              <span>Weather</span>
            </button>

            <button
              onClick={() => setShowSafetyLayer(!showSafetyLayer)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                showSafetyLayer
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Safety Risk</span>
            </button>

            <button
              onClick={() => setShowStopsLayer(!showStopsLayer)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                showStopsLayer
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Passenger Stops</span>
            </button>
          </div>

          {/* Quick Actions & Reset View */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoomLevel(1)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/60 text-xs font-semibold text-slate-200 hover:bg-slate-800 shadow-md transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Center Bus</span>
            </button>
          </div>
        </div>
      )}

      {/* SVG Canvas Map Display */}
      <div className={`w-full ${heightClass} relative overflow-hidden bg-slate-950`}>
        <svg
          className="w-full h-full"
          viewBox="0 0 1000 450"
          preserveAspectRatio="xMidYMid slice"
          style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.3s ease' }}
        >
          <defs>
            {/* Map Grid Pattern */}
            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            </pattern>

            {/* Glowing Bus Gradient */}
            <radialGradient id="busGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>

            {/* Flash Flood Danger Zone Gradient */}
            <radialGradient id="floodZone" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#ef4444" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>

            {/* Fog Zone Gradient */}
            <radialGradient id="fogZone" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Grid Background */}
          <rect width="1000" height="450" fill="url(#gridPattern)" />

          {/* Terrain Contour Lines */}
          <path
            d="M 0,380 Q 250,260 500,320 T 1000,200"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="80"
          />

          {/* WEATHER OVERLAYS */}
          {showWeatherLayer && (
            <>
              {/* Fog at Silverwood Pass */}
              <circle cx="480" cy="160" r="75" fill="url(#fogZone)" />
              <text x="480" y="95" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="bold">
                🌫️ Fog Zone (Visibility 4.5km)
              </text>

              {/* Rain & Flood Hazard at Pine Crest Junction */}
              <circle cx="620" cy="240" r="90" fill="url(#floodZone)" />
              <circle cx="620" cy="240" r="90" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 4" className="animate-spin-slow" />
              <text x="620" y="140" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="bold">
                ⚠️ Flash Flood Hazard Zone (92% Rain)
              </text>
            </>
          )}

          {/* TRAFFIC OVERLAYS / ROUTE SEGMENTS */}
          {/* Segment 1: Completed (Green) */}
          <path
            d="M 80,340 Q 140,310 200,280 T 340,220"
            fill="none"
            stroke={showTrafficLayer ? '#10b981' : '#64748b'}
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Segment 2: Silverwood Pass (Moderate Amber Traffic) */}
          <path
            d="M 340,220 L 480,160"
            fill="none"
            stroke={showTrafficLayer ? '#f59e0b' : '#64748b'}
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Segment 3: Pine Crest Hazard (High Red Congestion) */}
          <path
            d="M 480,160 Q 550,200 620,240"
            fill="none"
            stroke={showTrafficLayer ? '#ef4444' : '#64748b'}
            strokeWidth="8"
            strokeDasharray={showTrafficLayer ? '8 4' : 'none'}
            strokeLinecap="round"
          />

          {/* Alternative Route Branching Line (Safe Reroute to Pine Crest North) */}
          <path
            d="M 480,160 Q 560,140 650,180"
            fill="none"
            stroke="#10b981"
            strokeWidth="4"
            strokeDasharray="6 3"
          />

          {/* Segment 4: To Destination (Clear Green) */}
          <path
            d="M 620,240 L 780,150 L 910,100"
            fill="none"
            stroke={showTrafficLayer ? '#10b981' : '#64748b'}
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* WAYPOINT PINS & MARKERS */}
          {/* Start Terminal */}
          <g transform="translate(80, 340)">
            <circle r="12" fill="#0f172a" stroke="#3b82f6" strokeWidth="3" />
            <circle r="4" fill="#3b82f6" />
            <text x="0" y="28" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">
              Central Terminal
            </text>
          </g>

          {/* Completed Stop */}
          <g transform="translate(200, 280)">
            <circle r="8" fill="#10b981" />
            <text x="0" y="22" textAnchor="middle" fill="#64748b" fontSize="10">
              Metro Hub
            </text>
          </g>

          {/* Upcoming Location: Silverwood Pass */}
          <g transform="translate(480, 160)" className="cursor-pointer" onClick={() => setSelectedPin('loc-1')}>
            <circle r="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="3" />
            <text x="0" y="-16" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="bold">
              Silverwood Pass
            </text>
            <text x="0" y="24" textAnchor="middle" fill="#cbd5e1" fontSize="10">
              15:42 (14.2km)
            </text>
          </g>

          {/* UNSAFE PASSENGER STOP #4 (Pine Crest Junction) */}
          {showStopsLayer && (
            <g
              transform="translate(620, 240)"
              className="cursor-pointer"
              onClick={() => {
                setSelectedPin('stop-4');
                onSelectStop && onSelectStop('stop-4');
              }}
            >
              <circle r="22" fill="#ef4444" opacity="0.3" className="animate-ping" />
              <circle r="12" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                #4
              </text>
              <rect x="-65" y="18" width="130" height="24" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1" />
              <text x="0" y="34" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold">
                ⚠️ UNSAFE STOP (14 Pax)
              </text>
            </g>
          )}

          {/* RECOMMENDED ALTERNATIVE SAFE STOP */}
          {showStopsLayer && (
            <g
              transform="translate(650, 180)"
              className="cursor-pointer"
              onClick={() => {
                setSelectedPin('alt-4a');
                onSelectStop && onSelectStop('stop-4');
              }}
            >
              <circle r="12" fill="#10b981" stroke="#ffffff" strokeWidth="2.5" />
              <path d="M-4 -2 L0 3 L5 -4" fill="none" stroke="#ffffff" strokeWidth="2" />
              <rect x="-75" y="-36" width="150" height="22" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1" />
              <text x="0" y="-22" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="bold">
                ✓ RECOMMENDED SAFE STOP
              </text>
            </g>
          )}

          {/* Destination */}
          <g transform="translate(910, 100)">
            <circle r="12" fill="#0f172a" stroke="#10b981" strokeWidth="3" />
            <circle r="5" fill="#10b981" />
            <text x="0" y="28" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">
              Highland Valley
            </text>
          </g>

          {/* LIVE MOVING BUS POSITION MARKER */}
          <g transform="translate(340, 220)" className="cursor-pointer">
            <circle r="36" fill="url(#busGlow)" className="animate-pulse" />
            <rect x="-18" y="-14" width="36" height="28" rx="8" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
            {/* Bus windshield */}
            <rect x="8" y="-10" width="6" height="20" rx="2" fill="#93c5fd" />
            {/* Bus Wheels */}
            <circle cx="-10" cy="14" r="3" fill="#020617" />
            <circle cx="10" cy="14" r="3" fill="#020617" />
            {/* Tooltip Header */}
            <rect x="-60" y="-42" width="120" height="22" rx="6" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1" />
            <text x="0" y="-28" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              BUS #SB-8821 ({currentSpeed} km/h)
            </text>
          </g>
        </svg>

        {/* Selected Pin Details Overlay Card */}
        {selectedPin === 'stop-4' && (
          <div className="absolute bottom-16 right-4 max-w-sm p-4 rounded-xl bg-slate-900/95 border border-red-500/40 text-white shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-3">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-white">Pine Crest Junction (Stop #4)</h4>
                  <p className="text-xs text-slate-400">ETA 16:15 • 14 Affected Passengers</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedPin(null)}
                className="text-slate-400 hover:text-white text-xs px-1.5 py-0.5 rounded bg-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="my-2 p-2 rounded-lg bg-red-950/60 border border-red-800/60 text-xs">
              <p className="font-bold text-red-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                POTENTIALLY UNSAFE BOARDING BAY
              </p>
              <p className="text-slate-300 mt-1">
                Water accumulation expected at curb (20cm deep). Drainage bottleneck detected.
              </p>
            </div>

            <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-800">
              <span className="text-xs text-emerald-400 font-medium">Alternative Available (1.2 km)</span>
              {onSelectStop && (
                <button
                  onClick={() => onSelectStop('stop-4')}
                  className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white shadow-sm transition-colors"
                >
                  View Safety Analysis
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Map Footer Live Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-slate-950 border-t border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>Last GPS Update:</span>
            <span className="text-white font-mono font-bold">{lastGpsUpdateSec}s ago</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span>Network:</span>
            <span className="text-slate-200 font-medium">{networkStatus}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-medium">Current Bus Velocity:</span>
          <span className="px-2.5 py-0.5 rounded bg-blue-950 text-blue-300 font-mono font-bold text-xs border border-blue-800/60">
            {currentSpeed} km/h
          </span>
        </div>
      </div>
    </div>
  );
};
