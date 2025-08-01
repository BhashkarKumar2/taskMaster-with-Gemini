import type { FC } from 'react';
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  HomeIcon, 
  CheckSquareIcon, 
  FolderIcon, 
  BarChart3Icon, 
  LogOutIcon,
  UserIcon
} from 'lucide-react';

const Layout: FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Tasks', href: '/tasks', icon: CheckSquareIcon },
    { name: 'Projects', href: '/projects', icon: FolderIcon },
    { name: 'Analytics', href: '/analytics', icon: BarChart3Icon },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <div className="sidebar-container">
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Logo */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '4rem', 
            padding: '0 1rem', 
            borderBottom: '1px solid rgba(0, 0, 0, 0.1)' 
          }}>
            <h1 style={{ 
              fontSize: '1.25rem', 
              fontWeight: '700', 
              color: '#3b82f6',
              margin: 0 
            }}>
              TaskMaster AI
            </h1>
          </div>

          {/* Navigation */}
          <nav style={{ flex: 1, padding: '1.5rem 1rem' }}>
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`nav-link ${active ? 'active' : ''}`}
                >
                  <Icon className="nav-icon" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div style={{ 
            borderTop: '1px solid rgba(0, 0, 0, 0.1)', 
            padding: '1rem' 
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              marginBottom: '1rem' 
            }}>
              <div style={{
                width: '2.5rem',
                height: '2.5rem',
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '0.75rem'
              }}>
                <UserIcon style={{ width: '1.25rem', height: '1.25rem', color: 'white' }} />
              </div>
              <div>
                <p style={{ 
                  fontSize: '0.875rem', 
                  fontWeight: '600', 
                  color: '#374151', 
                  margin: 0 
                }}>
                  {user.name}
                </p>
                <p style={{ 
                  fontSize: '0.75rem', 
                  color: '#6b7280', 
                  margin: 0 
                }}>
                  {user.email}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem 1rem',
                fontSize: '0.875rem',
                color: '#6b7280',
                borderRadius: '0.5rem',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                e.currentTarget.style.color = '#ef4444';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#6b7280';
              }}
            >
              <LogOutIcon style={{ 
                width: '1rem', 
                height: '1rem', 
                marginRight: '0.75rem' 
              }} />
              Sign out
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="main-content">
        <div className="animate-fade-in">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
