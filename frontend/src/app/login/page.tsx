'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bus, User, Lock, ShieldCheck, ArrowRight, KeyRound, Check } from 'lucide-react';
import { UserRole } from '../../types';

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole>('DRIVER');
  const [identifier, setIdentifier] = useState('driver.vance@smartbus.org');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  const handleRoleChange = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'DRIVER') {
      setIdentifier('driver.vance@smartbus.org');
    } else if (role === 'PASSENGER') {
      setIdentifier('passenger.jenkins@gmail.com');
    } else if (role === 'ADMIN') {
      setIdentifier('admin.control@smartbus.org');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === 'DRIVER') {
      router.push('/driver/dashboard');
    } else if (selectedRole === 'PASSENGER') {
      router.push('/passenger/dashboard');
    } else {
      router.push('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-950 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center space-y-3">
        <Link href="/" className="inline-flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-500/30">
            <Bus className="w-7 h-7" />
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-black text-white tracking-tight leading-none">SMART BUS</h1>
            <p className="text-xs text-blue-400 font-medium leading-tight">Proactive Safety Platform</p>
          </div>
        </Link>
        <h2 className="text-xl font-extrabold text-white pt-2">Access Portal Authentication</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-white py-8 px-6 shadow-2xl rounded-3xl sm:px-10 border border-slate-200">
          {/* Role Selection Tabs */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Select Operating Role
            </label>
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => handleRoleChange('DRIVER')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedRole === 'DRIVER'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Driver
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange('PASSENGER')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedRole === 'PASSENGER'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Passenger
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange('ADMIN')}
                className={`py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedRole === 'ADMIN'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Admin
              </button>
            </div>
          </div>

          {/* Login Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {selectedRole === 'DRIVER'
                  ? 'Driver ID or Operational Email'
                  : selectedRole === 'PASSENGER'
                  ? 'Ticket ID or Email'
                  : 'Administrator Email'}
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  placeholder="Enter your credential"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Security Password</label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500"
                />
                <span className="font-semibold text-slate-600">Remember session</span>
              </label>
              <a href="#" className="font-bold text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
              >
                <span>Login to {selectedRole} Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Quick Demo Access Presets */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2 text-center">
              Quick Academic Presentation Presets
            </span>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedRole('DRIVER');
                  router.push('/driver/dashboard');
                }}
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-between transition-colors"
              >
                <span>🚀 Instant Demo Login as Driver (Robert Vance)</span>
                <span className="text-blue-600">&rarr;</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole('PASSENGER');
                  router.push('/passenger/dashboard');
                }}
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-between transition-colors"
              >
                <span>👥 Instant Demo Login as Passenger (Sarah Jenkins)</span>
                <span className="text-blue-600">&rarr;</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedRole('ADMIN');
                  router.push('/admin/dashboard');
                }}
                className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-between transition-colors"
              >
                <span>📊 Instant Demo Login as Administrator</span>
                <span className="text-blue-600">&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
