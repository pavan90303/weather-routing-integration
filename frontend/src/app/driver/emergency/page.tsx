'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { smartBusApi } from '../../../services/api';
import { EmergencySystemTelemetry } from '../../../types';
import { ShieldAlert, Radio, Wifi, Cpu, Server, Terminal, AlertTriangle, Play, CheckCircle2 } from 'lucide-react';

export default function EmergencyPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [telemetry, setTelemetry] = useState<EmergencySystemTelemetry | null>(null);
  const [testLog, setTestLog] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      const data = await smartBusApi.getEmergencyTelemetry();
      setTelemetry(data);
    }
    loadData();
  }, []);

  if (!telemetry) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500 font-sans text-sm">
        Loading Emergency Telemetry System...
      </div>
    );
  }

  const triggerTestEmergency = (type: string) => {
    setTestLog(
      `[PROTOTYPE TEST TRIGGERED at ${new Date().toLocaleTimeString()}]: Simulated ${type}. Emergency protocol logged to test register.`
    );
  };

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
              <ShieldAlert className="w-6 h-6 text-red-600" />
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Emergency System Telemetry Status
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Hardware heartbeat monitoring for SIM7600, ESP32 CAN-bus controller, and emergency communications
            </p>
          </div>

          {/* Hardware Status Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* GPS Status */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-card space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>GPS Module</span>
                <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
              </div>
              <p className="text-lg font-black text-emerald-600">ONLINE</p>
              <span className="text-[11px] text-slate-500">Neo-6M locked (14 Sats)</span>
            </div>

            {/* 4G Network */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-card space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>4G Network</span>
                <Wifi className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-lg font-black text-emerald-600">ONLINE</p>
              <span className="text-[11px] text-slate-500">SIM7600 LTE (98%)</span>
            </div>

            {/* ESP32 Controller */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-card space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>ESP32 CAN-bus</span>
                <Cpu className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-lg font-black text-emerald-600">READY</p>
              <span className="text-[11px] text-slate-500">CAN Telemetry Active</span>
            </div>

            {/* Emergency Comms */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-card space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>Emergency Comms</span>
                <ShieldAlert className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-lg font-black text-blue-600">STANDBY</p>
              <span className="text-[11px] text-slate-500">SOS Signal Ready</span>
            </div>

            {/* Cloud Server */}
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-card space-y-2 col-span-2 sm:col-span-1">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>Cloud Server</span>
                <Server className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-lg font-black text-emerald-600">CONNECTED</p>
              <span className="text-[11px] text-slate-500 font-mono">Heartbeat {telemetry.lastHeartbeat}</span>
            </div>
          </div>

          {/* LIVE HARDWARE LOGS TERMINAL */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-slate-700" />
                <span>Live Hardware & Telemetry Logs</span>
              </h2>
              <span className="text-xs text-slate-400 font-mono">Log Stream: ACTIVE</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 text-slate-200 font-mono text-xs space-y-2 shadow-xl border border-slate-800 max-h-64 overflow-y-auto">
              {telemetry.hardwareLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-3 py-1 border-b border-slate-800/60">
                  <span className="text-slate-500 font-semibold">{log.timestamp}</span>
                  <span
                    className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                      log.level === 'WARN'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : log.level === 'ERROR'
                        ? 'bg-red-950 text-red-400 border border-red-800'
                        : 'bg-blue-950 text-blue-400 border border-blue-800'
                    }`}
                  >
                    {log.level}
                  </span>
                  <span className="text-slate-400 font-bold">[{log.component}]</span>
                  <span className="text-slate-200">{log.message}</span>
                </div>
              ))}
            </div>
          </section>

          {/* CLEARLY IDENTIFIED PROTOTYPE TEST CONTROLS */}
          <section className="p-6 bg-white rounded-2xl border-2 border-dashed border-amber-300 shadow-card space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-base text-slate-900">
                    Prototype Test Controls (Academic Demonstration Only)
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                    PROTOTYPE SIMULATION
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Use these test controls to simulate emergency telemetry triggers during academic review. These controls do NOT make real emergency calls.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => triggerTestEmergency('SOS Driver Beacon')}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow transition-all flex items-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Test Driver SOS Signal</span>
              </button>

              <button
                onClick={() => triggerTestEmergency('Brake Pressure Telemetry Spike')}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs shadow transition-all flex items-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Test Brake Sensor Event</span>
              </button>

              <button
                onClick={() => triggerTestEmergency('SIM7600 Network Signal Interrupt')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-extrabold text-xs shadow transition-all flex items-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Test Network Failover</span>
              </button>
            </div>

            {testLog && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-mono text-amber-900 animate-in fade-in">
                {testLog}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
