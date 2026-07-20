import React from 'react';
import { User, Mail, Shield, Clock, Sparkles } from 'lucide-react';

interface DashboardProps {
  user?: any;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const userName = user?.name || localStorage.getItem('userName') || 'Purvesh Nemade';
  const userEmail = user?.email || 'purveshn@email.com';
  const lastActive = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-2">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-white shadow-xl shadow-indigo-100">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase text-white">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>OPERATIONAL DASHBOARD</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome Back, {userName}!
          </h1>
          <p className="text-indigo-100 text-sm sm:text-base max-w-xl">
            You have successfully authenticated into the secure operational control dashboard.
          </p>
        </div>
      </div>

      {/* Profile Details Card - Pure White with Crisp Text */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Card Header */}
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-800">Account Profile Specification</h2>
          <span className="text-xs px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
            Active Session
          </span>
        </div>

        {/* Card Details */}
        <div className="p-6 divide-y divide-slate-100">
          {/* Full Name */}
          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-3 text-slate-600 text-sm font-medium">
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                <User className="w-4 h-4" />
              </div>
              <span>Full Name</span>
            </div>
            <span className="text-slate-900 font-bold text-base">{userName}</span>
          </div>

          {/* Email Address */}
          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-3 text-slate-600 text-sm font-medium">
              <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
                <Mail className="w-4 h-4" />
              </div>
              <span>Email Address</span>
            </div>
            <span className="text-slate-900 font-semibold text-sm">{userEmail}</span>
          </div>

          {/* Access Role */}
          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-3 text-slate-600 text-sm font-medium">
              <div className="p-2 rounded-lg bg-pink-50 text-pink-600">
                <Shield className="w-4 h-4" />
              </div>
              <span>Access Role Privilege</span>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              Admin
            </span>
          </div>

          {/* Last Activity */}
          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center space-x-3 text-slate-600 text-sm font-medium">
              <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                <Clock className="w-4 h-4" />
              </div>
              <span>Last Activity Verification</span>
            </div>
            <span className="text-slate-700 font-mono text-sm bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
              {lastActive}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;