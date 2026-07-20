import React from 'react';
import { Activity, User, Mail, ShieldCheck, Clock } from 'lucide-react';

interface DashboardProps {
  user?: any;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div>
      <div className="banner-card">
        <div className="banner-tag">
          <Activity size={14} />
          <span>OPERATIONAL DASHBOARD</span>
        </div>
        <h1 className="banner-title">
          Welcome Back, {user?.name || 'Purvesh Nemade'}!
        </h1>
        <p className="banner-desc">
          You have successfully authenticated into the secure operational control dashboard.
        </p>
      </div>

      <div className="panel-card">
        <div className="panel-header-bar">
          <span className="panel-header-title">Account Profile Specification</span>
          <span className="badge-active">
            <span className="badge-active-dot"></span>
            Active Session
          </span>
        </div>

        <div className="panel-row">
          <div className="panel-row-label">
            <User size={16} />
            <span>Full Name</span>
          </div>
          <div className="panel-row-value">{user?.name || 'Purvesh Nemade'}</div>
        </div>

        <div className="panel-row">
          <div className="panel-row-label">
            <Mail size={16} />
            <span>Email Address</span>
          </div>
          <div className="panel-row-value">{user?.email || 'nemadepurvesh12@gmail.com'}</div>
        </div>

        <div className="panel-row">
          <div className="panel-row-label">
            <ShieldCheck size={16} />
            <span>Access Role Privilege</span>
          </div>
          <div className="panel-row-value">
            <span className="badge-role">{user?.role || 'Admin'}</span>
          </div>
        </div>

        <div className="panel-row">
          <div className="panel-row-label">
            <Clock size={16} />
            <span>Last Activity Verification</span>
          </div>
          <div className="panel-row-value">09:02:52 PM</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;