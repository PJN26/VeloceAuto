import React from 'react';
import { useAuth } from '../context/AuthContext';

function DashboardPlaceholder() {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Welcome Header */}
      <div className="relative overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 mb-8 shadow-2xl shadow-slate-950">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4 capitalize">
            {user?.role} Dashboard
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
            Welcome back, <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">{user?.name}</span>!
          </h1>
          <p className="text-slate-400 max-w-2xl text-base md:text-lg">
            This is the Car Dealership Inventory System dashboard. Below are your account details and status info.
          </p>
        </div>
      </div>

      {/* Grid containing Profile Details & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur-md border border-slate-850 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            User Profile Information
          </h2>
          <div className="divide-y divide-slate-800">
            <div className="py-4 grid grid-cols-3 gap-4">
              <span className="text-sm font-medium text-slate-400">Account ID</span>
              <span className="text-sm font-mono text-slate-200 col-span-2">{user?._id || user?.id}</span>
            </div>
            <div className="py-4 grid grid-cols-3 gap-4">
              <span className="text-sm font-medium text-slate-400">Name</span>
              <span className="text-sm text-slate-200 col-span-2">{user?.name}</span>
            </div>
            <div className="py-4 grid grid-cols-3 gap-4">
              <span className="text-sm font-medium text-slate-400">Email Address</span>
              <span className="text-sm text-slate-200 col-span-2">{user?.email}</span>
            </div>
            <div className="py-4 grid grid-cols-3 gap-4">
              <span className="text-sm font-medium text-slate-400">Role Privilege</span>
              <span className="text-sm font-semibold text-indigo-400 capitalize col-span-2">{user?.role}</span>
            </div>
          </div>
        </div>

        {/* Quick Stats or Status card */}
        <div className="bg-slate-900/50 backdrop-blur-md border border-slate-850 rounded-2xl p-6 md:p-8 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Sprint 8 Status</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Authentication structure and routing are fully set up. The Vehicle Dashboard functionality will be introduced in subsequent sprints.
            </p>
            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-xs font-semibold text-emerald-400 tracking-wide uppercase">API Session Active</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Bearer Auth Token successfully validated by the server.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPlaceholder;
