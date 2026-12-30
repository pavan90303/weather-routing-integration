'use client';

import React, { useMemo } from 'react';

export interface SimpleMapProps {
  sourceName?: string;
  destinationName?: string;
  upcomingName?: string;
  routeCoordinates?: Array<{ lat: number; lng: number }> | null;
  riskLevel?: 'LOW' | 'MEDIUM' | 'HIGH' | string;
  currentSpeedKmH?: number;
  lastUpdate?: string;
  routeStatus?: string;
  distanceKm?: number;
}

export const SimpleMap: React.FC<SimpleMapProps> = ({
  sourceName = 'Origin',
  destinationName = 'Destination',
  upcomingName = 'Upcoming Corridor',
  routeCoordinates = null,
  riskLevel = 'LOW',
  currentSpeedKmH = 58,
  lastUpdate = 'Live GPS Sync',
  routeStatus = 'On Schedule • Normal Operations',
}) => {
  const normRisk = (riskLevel || 'LOW').toUpperCase();
  const isHighRisk = normRisk === 'HIGH';
  const isMediumRisk = normRisk === 'MEDIUM';

  // Compute dynamic SVG coordinates from real driving coordinates
  const mapData = useMemo(() => {
    if (!routeCoordinates || routeCoordinates.length < 2) {
      return null;
    }

    let minLat = Infinity,
      maxLat = -Infinity,
      minLng = Infinity,
      maxLng = -Infinity;

    for (const pt of routeCoordinates) {
      if (pt.lat < minLat) minLat = pt.lat;
      if (pt.lat > maxLat) maxLat = pt.lat;
      if (pt.lng < minLng) minLng = pt.lng;
      if (pt.lng > maxLng) maxLng = pt.lng;
    }

    const latSpan = maxLat - minLat || 0.01;
    const lngSpan = maxLng - minLng || 0.01;

    // SVG canvas: 800 x 300 with 80px horizontal padding, 50px vertical padding
    const toSvg = (lat: number, lng: number) => {
      const x = 90 + ((lng - minLng) / lngSpan) * (800 - 180);
      const y = 240 - ((lat - minLat) / latSpan) * (300 - 100);
      return { x: Math.round(x), y: Math.round(y) };
    };

    // Downsample points for smooth, crisp SVG rendering
    const step = Math.max(1, Math.floor(routeCoordinates.length / 80));
    const sampled: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < routeCoordinates.length; i += step) {
      sampled.push(toSvg(routeCoordinates[i].lat, routeCoordinates[i].lng));
    }
    const lastCoord = routeCoordinates[routeCoordinates.length - 1];
    sampled.push(toSvg(lastCoord.lat, lastCoord.lng));

    const pathString = sampled.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x},${pt.y}`).join(' ');

    const midIdx = Math.floor(sampled.length * 0.45);
    const completedPathString = sampled
      .slice(0, midIdx + 1)
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x},${pt.y}`)
      .join(' ');

    const startPt = sampled[0];
    const endPt = sampled[sampled.length - 1];
    const busPt = sampled[midIdx];

    return {
      fullPath: pathString,
      completedPath: completedPathString,
      start: startPt,
      end: endPt,
      bus: busPt,
    };
  }, [routeCoordinates]);

  // Fallback points when no driving path is loaded yet
  const fallbackStart = { x: 100, y: 210 };
  const fallbackBus = { x: 340, y: 160 };
  const fallbackStop = { x: 530, y: 180 };
  const fallbackEnd = { x: 710, y: 110 };

  const startPt = mapData?.start || fallbackStart;
  const busPt = mapData?.bus || fallbackBus;
  const endPt = mapData?.end || fallbackEnd;
  const stopPt = mapData ? busPt : fallbackStop;

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Dynamic Map Canvas Illustration */}
      <div className="w-full h-64 md:h-80 bg-slate-900 relative flex items-center justify-center p-6 select-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 800 300"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Background subtle technical grid */}
          <pattern id="simpleGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
          <rect width="800" height="300" fill="url(#simpleGrid)" />

          {/* Full Journey Route Path Line */}
          {mapData ? (
            <path
              d={mapData.fullPath}
              fill="none"
              stroke="#0284c7"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d={`M ${fallbackStart.x},${fallbackStart.y} Q ${fallbackBus.x},${fallbackBus.y - 40} ${fallbackEnd.x},${fallbackEnd.y}`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}

          {/* Completed Segment Line */}
          {mapData ? (
            <path
              d={mapData.completedPath}
              fill="none"
              stroke="#16a34a"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d={`M ${fallbackStart.x},${fallbackStart.y} L ${fallbackBus.x},${fallbackBus.y}`}
              fill="none"
              stroke="#16a34a"
              strokeWidth="5"
              strokeLinecap="round"
            />
          )}

          {/* Origin Marker */}
          <g transform={`translate(${startPt.x}, ${startPt.y})`}>
            <circle r="10" fill="#0f172a" stroke="#16a34a" strokeWidth="3" />
            <text x="0" y="24" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">
              {sourceName}
            </text>
          </g>

          {/* Dynamic Bus Location Marker */}
          <g transform={`translate(${busPt.x}, ${busPt.y})`}>
            <circle r="22" fill="#1d4ed8" opacity="0.35" className="animate-pulse" />
            <circle r="13" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2.5" />
            <text x="0" y="-20" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="900">
              BUS ({currentSpeedKmH} km/h)
            </text>
            <text x="0" y="28" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="bold">
              {upcomingName}
            </text>
          </g>

          {/* Dynamic Risk Stop Marker */}
          <g transform={`translate(${stopPt.x}, ${stopPt.y})`}>
            <circle
              r="13"
              fill={isHighRisk ? '#dc2626' : isMediumRisk ? '#d97706' : '#16a34a'}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text x="0" y="4" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
              {isHighRisk ? '!' : isMediumRisk ? '⚠' : '✓'}
            </text>
            <rect
              x="-65"
              y="-42"
              width="130"
              height="22"
              rx="5"
              fill={isHighRisk ? '#991b1b' : isMediumRisk ? '#78350f' : '#14532d'}
            />
            <text x="0" y="-27" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
              {isHighRisk
                ? `${(upcomingName || 'CORRIDOR').slice(0, 10).toUpperCase()} (HIGH RISK)`
                : isMediumRisk
                ? `${(upcomingName || 'CORRIDOR').slice(0, 10).toUpperCase()} (CAUTION)`
                : `${(upcomingName || 'CORRIDOR').slice(0, 10).toUpperCase()} (SAFE)`}
            </text>
          </g>

          {/* Destination Marker */}
          <g transform={`translate(${endPt.x}, ${endPt.y})`}>
            <circle r="10" fill="#0f172a" stroke="#0284c7" strokeWidth="3" />
            <text x="0" y="24" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="bold">
              {destinationName}
            </text>
          </g>
        </svg>
      </div>

      {/* Below Map Status Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-slate-50 p-4 text-xs font-semibold text-slate-700">
        <div className="py-2 sm:py-0 text-center sm:text-left sm:px-3">
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Last Location Update</span>
          <span className="text-slate-900 font-extrabold">{lastUpdate}</span>
        </div>
        <div className="py-2 sm:py-0 text-center sm:text-left sm:px-3">
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Current Speed</span>
          <span className="text-blue-700 font-extrabold">{currentSpeedKmH} km/h</span>
        </div>
        <div className="py-2 sm:py-0 text-center sm:text-left sm:px-3">
          <span className="text-slate-400 block text-[10px] uppercase font-bold">Route Status</span>
          <span
            className={
              isHighRisk
                ? 'text-red-700 font-extrabold'
                : isMediumRisk
                ? 'text-amber-700 font-extrabold'
                : 'text-emerald-700 font-extrabold'
            }
          >
            {routeStatus}
          </span>
        </div>
      </div>
    </div>
  );
};
