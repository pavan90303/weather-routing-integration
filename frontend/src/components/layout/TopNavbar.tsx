'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, Bell, Navigation, Radio } from 'lucide-react';

interface TopNavbarProps {
  onToggleSidebar?: () => void;
  onOpenNotifications?: () => void;
  unreadNotificationsCount?: number;
  currentRole?: string;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onToggleSidebar }) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-8 bg-white border-b border-slate-200 shadow-xs">
      {/* Left: Mobile Menu & Current Route */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-600 hover:text-slate-900 rounded-lg lg:hidden"
          aria-label="Toggle Sidebar Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-blue-600 hidden sm:block" />
          <span className="font-extrabold text-slate-900 text-sm sm:text-base">
            Smart Bus Live Corridor
          </span>
        </div>
      </div>

      {/* Right: Bus Status, GPS Status, Notification Icon */}
      <div className="flex items-center gap-3 sm:gap-6 text-xs font-bold">
        {/* Bus Status */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>On Route</span>
        </div>

        {/* GPS Status */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700">
          <Radio className="w-3.5 h-3.5 text-blue-600" />
          <span>GPS Active</span>
        </div>

        {/* Notification Icon */}
        <button
          onClick={() => alert('Notification: Potential safety concern at Stop #4 (Pine Crest Junction).')}
          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors relative"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full" />
        </button>
      </div>
    </header>
  );
};
