'use client';

import React, { useState } from 'react';
import { NotificationItem } from '../../types';
import { RiskBadge } from '../safety/RiskBadge';
import { Bell, X, CheckCheck, Filter, ShieldAlert, CloudRain, MapPin, Bus, Navigation } from 'lucide-react';
import Link from 'next/link';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkRead: (id: string) => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkRead,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  if (!isOpen) return null;

  const filtered = notifications.filter(
    (n) => selectedCategory === 'ALL' || n.category === selectedCategory
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-700">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Notification Center</h3>
              <p className="text-xs text-slate-500">Live Proactive Route & Safety Intelligence</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="p-3 border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
          {['ALL', 'PASSENGER_SAFETY', 'WEATHER', 'TRAFFIC', 'SYSTEM'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full font-semibold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Notification Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs">
              No notifications found in this category.
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className={`p-4 rounded-xl border transition-all ${
                  !item.isRead
                    ? 'bg-blue-50/40 border-blue-200 shadow-xs'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                      {item.category.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">{item.time}</span>
                  </div>

                  <RiskBadge level={item.riskLevel} size="sm" />
                </div>

                <h4 className="font-extrabold text-slate-900 text-sm mb-1">{item.title}</h4>
                <p className="text-xs text-slate-600 mb-2">{item.reason}</p>

                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 mb-3 font-medium">
                  <strong>Action: </strong> {item.recommendedAction}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  {!item.isRead ? (
                    <button
                      onClick={() => onMarkRead(item.id)}
                      className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Mark as read
                    </button>
                  ) : (
                    <span className="text-slate-400 text-[11px]">Acknowledged</span>
                  )}

                  {item.linkUrl && (
                    <Link
                      href={item.linkUrl}
                      onClick={onClose}
                      className="font-bold text-slate-900 hover:underline flex items-center gap-1"
                    >
                      View Details &rarr;
                    </Link>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
