import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, User } from 'lucide-react';

interface LayoutProps {
  user?: any;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ user, onLogout }) => {
  const location = useLocation();

  return (
    <div className="layout-container">
      <header className="layout-header">
        <div className="layout-header-content">
          <div className="nav-left-group">
            <Link to="/dashboard" className="brand-logo">
              <div className="brand-icon">D</div>
              <span className="brand-text">DASHBOARD</span>
            </Link>

            <nav className="nav-links">
              <Link
                to="/dashboard"
                className={`nav-item ${
                  location.pathname === '/dashboard' ? 'active' : ''
                }`}
              >
                <LayoutDashboard size={18} />
                <span>Dashboard Overview</span>
              </Link>
              <Link
                to="/users"
                className={`nav-item ${
                  location.pathname.startsWith('/users') ? 'active' : ''
                }`}
              >
                <Users size={18} />
                <span>Manage Users</span>
              </Link>
            </nav>
          </div>

          <div className="nav-right-group">
            <div className="user-profile-badge">
              <div className="user-avatar-small">
                <User size={14} />
              </div>
              <span>{user?.name || 'Purvesh Nemade'}</span>
            </div>

            <button onClick={onLogout} className="btn-logout">
              <LogOut size={16} />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;