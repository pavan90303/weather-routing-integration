'use client';

import React, { useState } from 'react';
import { smartBusApi } from '../../services/api';
import { RiskBadge } from './RiskBadge';
import { ShieldCheck, Play, Search, AlertTriangle, CloudRain, Clock, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface PreTripSafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PreTripSafetyModal: React.FC<PreTripSafetyModalProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [startLocation, setStartLocation] = useState('Central Terminal (Bay 4)');
  const [destination, setDestination] = useState('Highland Valley Terminal');
  const [travelDate, setTravelDate] = useState('2026-09-09');
  const [departureTime, setDepartureTime] = useState('13:00');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    const result = await smartBusApi.analyzeRouteSafety(
      startLocation,
      destination,
      travelDate,
      departureTime
    );
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const handleStartTrip = () => {
    onClose();
    router.push('/driver/dashboard');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">Pre-Trip Safety Analysis</h2>
              <p className="text-xs text-slate-300">
                Proactive route condition analysis prior to journey commencement
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-sm font-bold px-2 py-1 rounded bg-slate-800"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Form Controls */}
          <form onSubmit={handleAnalyze} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Starting Point</label>
              <input
                type="text"
                value={startLocation}
                onChange={(e) => setStartLocation(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Destination</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Departure Time</label>
              <input
                type="time"
                value={departureTime}
                onChange={(e) => setDepartureTime(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium bg-white rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={isAnalyzing}
                className="w-full py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <span>Analyzing Route...</span>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Analyze Route</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Analysis Results Display */}
          {analysisResult && (
            <div className="space-y-6 animate-in fade-in">
              {/* Score Overview */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-4 rounded-xl bg-blue-50/50 border border-blue-200">
                <div className="col-span-2 sm:col-span-1 flex flex-col justify-center items-center p-3 bg-white rounded-xl border border-blue-200 shadow-xs">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Route Safety Score</span>
                  <span className="text-3xl font-black text-blue-700">{analysisResult.routeSafetyScore} / 100</span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 flex flex-col justify-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Overall Risk</span>
                  <div className="mt-1">
                    <RiskBadge level={analysisResult.overallRisk} size="md" />
                  </div>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 flex flex-col justify-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Weather Hazards</span>
                  <span className="text-lg font-bold text-amber-600">{analysisResult.weatherRisksCount} Warnings</span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 flex flex-col justify-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Traffic Bottlenecks</span>
                  <span className="text-lg font-bold text-amber-600">+{analysisResult.trafficRisksCount} Delay</span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200 flex flex-col justify-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Stop Safety Flags</span>
                  <span className="text-lg font-bold text-red-600">{analysisResult.passengerStopWarningsCount} Unsafe Stop</span>
                </div>
              </div>

              {/* Waypoints Pre-Trip Safety Breakdown Table */}
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 mb-3">
                  Waypoint Risk & Condition Assessment
                </h4>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-3">Location</th>
                        <th className="p-3">ETA</th>
                        <th className="p-3">Weather Forecast</th>
                        <th className="p-3">Traffic Level</th>
                        <th className="p-3">Safety Status</th>
                        <th className="p-3">Risk Level</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {analysisResult.locationsBreakdown.map((row: any, idx: number) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="p-3 font-bold text-slate-900">{row.location}</td>
                          <td className="p-3 font-mono font-semibold text-blue-700">{row.eta}</td>
                          <td className="p-3 text-slate-700">{row.weather}</td>
                          <td className="p-3 font-semibold text-slate-800">{row.traffic}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                                row.safetyStatus === 'Safe'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : row.safetyStatus === 'Potentially Unsafe'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {row.safetyStatus}
                            </span>
                          </td>
                          <td className="p-3">
                            <RiskBadge level={row.risk} size="sm" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors"
          >
            Cancel & Return
          </button>

          {analysisResult && (
            <button
              onClick={handleStartTrip}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-lg shadow-blue-500/30 transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Smart Trip with Route Intelligence</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
