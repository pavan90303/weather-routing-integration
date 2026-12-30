'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bus, LayoutDashboard, Navigation, Users, AlertTriangle, Gauge } from 'lucide-react';

interface SidebarProps {
  role?: string;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/driver/dashboard', icon: LayoutDashboard },
    { name: 'Route', href: '/driver/route', icon: Navigation },
    { name: 'Passenger Stops', href: '/driver/stops', icon: Users },
    { name: 'Alerts', href: '/driver/alerts', icon: AlertTriangle },
    { name: 'Engine Performance', href: '/driver/engine', icon: Gauge },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 bg-slate-900 text-white transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-6 h-16 border-b border-slate-800 shrink-0">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-600 text-white">
            <Bus className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold tracking-tight text-white text-base block">
              SMART BUS
            </span>
            <span className="text-[10px] text-slate-400 font-semibold block">Driver Dashboard</span>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-6 px-4 space-y-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 text-xs text-slate-400">
          <p className="font-bold text-white">Smart Bus Transit Fleet</p>
          <p>Dynamic Corridor Intelligence</p>
        </div>
      </aside>
    </>
  );
};
