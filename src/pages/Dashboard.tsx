import React from 'react';

interface DashboardProps {
  user: any;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const fallbackUser = {
    name: user?.name || localStorage.getItem('userName') || 'Purvesh Nemade',
    email: user?.email || 'purveshn@email.com',
    role: 'Admin',
    lastActivity: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Welcome Back, <span className="text-indigo-600">{fallbackUser.name}</span>!
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          You have successfully authenticated into the secure operational control console matrix.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50">
          <h2 className="text-base font-semibold text-slate-900">Account Profile Specification</h2>
        </div>
        
        <div className="p-6 divide-y divide-slate-100 text-sm">
          
          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between first:pt-0">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:w-1/3">Full Name</span>
            <span className="font-medium text-slate-800 sm:w-2/3 mt-0.5 sm:mt-0">{fallbackUser.name}</span>
          </div>

          
          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:w-1/3">Email Address</span>
            <span className="font-mono text-slate-600 sm:w-2/3 mt-0.5 sm:mt-0">{fallbackUser.email}</span>
          </div>

          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:w-1/3">Access Role Privilege</span>
            <div className="sm:w-2/3 mt-0.5 sm:mt-0">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                {fallbackUser.role}
              </span>
            </div>
          </div>

          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between last:pb-0">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 sm:w-1/3">Last Activity Verification</span>
            <span className="text-slate-500 font-mono sm:w-2/3 mt-0.5 sm:mt-0">{fallbackUser.lastActivity}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;