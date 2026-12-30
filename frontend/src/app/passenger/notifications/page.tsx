'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopNavbar } from '../../../components/layout/TopNavbar';
import { RiskBadge } from '../../../components/safety/RiskBadge';
import { smartBusApi } from '../../../services/api';
import { NotificationItem } from '../../../types';
import { Bell, CloudRain, Clock, MapPin, CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function PassengerNotificationsPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    async function loadData() {
      const data = await smartBusApi.getNotifications();
      setNotifications(data);
    }
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <Sidebar
        role="PASSENGER"
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <TopNavbar
          onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          currentRole="PASSENGER"
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-5xl w-full mx-auto">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2">
              <Bell className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Passenger Safety Notifications
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Short, clear safety advisories regarding drop-off points, weather alerts, and route changes
            </p>
          </div>

          <div className="space-y-4">
            {notifications.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-card space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
                        {item.category.replace('_', ' ')}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{item.time}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1">{item.title}</h3>
                  </div>
                  <RiskBadge level={item.riskLevel} size="sm" />
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  <span>{item.location}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{item.reason}</p>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-medium text-amber-900">
                  <strong>Recommended Passenger Action: </strong> {item.recommendedAction}
                </div>

                {item.linkUrl && (
                  <div className="pt-2 border-t border-slate-100 flex justify-end">
                    <Link
                      href={item.linkUrl}
                      className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                    >
                      Take Action &rarr;
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
