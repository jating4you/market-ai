import React from 'react';
import { Terminal, LogIn, LogOut, User, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  backendConnected: boolean | null;
}

export const Navbar: React.FC<NavbarProps> = ({ backendConnected }) => {
  const { isAuthenticated, fullName, roles, login, logout, isOffline } = useAuth();
  
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <nav className="navbar glass-card">
      <div className="nav-brand">
        <div style={{
          background: 'linear-gradient(135deg, hsl(var(--accent-primary)) 0%, hsl(var(--accent-secondary)) 100%)',
          padding: '8px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          color: 'white'
        }}>
          <Terminal size={20} />
        </div>
        <span className="accent-gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
          MVP HUB
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))', fontWeight: 500 }}>
          {currentDate}
        </span>
        
        {/* Backend Connectivity Status */}
        {backendConnected === null ? (
          <div className="status-badge" style={{ background: 'hsla(var(--accent-secondary), 0.1)', color: 'hsl(var(--accent-secondary))', borderColor: 'hsla(var(--accent-secondary), 0.2)' }}>
            <div className="status-indicator-dot" style={{ backgroundColor: 'hsl(var(--accent-secondary))', boxShadow: '0 0 8px hsl(var(--accent-secondary))' }} />
            Checking DB
          </div>
        ) : backendConnected ? (
          <div className="status-badge">
            <div className="status-indicator-dot" />
            Backend Active
          </div>
        ) : (
          <div className="status-badge" style={{ background: 'hsla(var(--accent-danger), 0.1)', color: 'hsl(var(--accent-danger))', borderColor: 'hsla(var(--accent-danger), 0.2)' }}>
            <div className="status-indicator-dot" style={{ backgroundColor: 'hsl(var(--accent-danger))', boxShadow: '0 0 8px hsl(var(--accent-danger))' }} />
            Offline Mode
          </div>
        )}

        {/* Keycloak Connection Warning (only shows if Keycloak is down) */}
        {isOffline && (
          <div className="status-badge" style={{ background: 'hsla(var(--accent-secondary), 0.1)', color: 'hsl(var(--accent-secondary))', borderColor: 'hsla(var(--accent-secondary), 0.2)' }}>
            🔑 Virtual Auth Mode
          </div>
        )}

        <div style={{ height: '24px', width: '1px', backgroundColor: 'hsl(var(--border-muted))' }} />

        {/* Keycloak Authentication Section */}
        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="user-profile-widget" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div className="user-avatar" style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'hsla(var(--accent-primary), 0.15)',
                border: '1px solid hsla(var(--accent-primary), 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'hsl(var(--accent-primary))'
              }}>
                <User size={16} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>
                  {fullName}
                </span>
                <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.1rem' }}>
                  {roles.filter(r => r === 'ADMIN' || r === 'USER').map(role => (
                    <span key={role} style={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      padding: '1px 5px',
                      borderRadius: '4px',
                      background: role === 'ADMIN' ? 'hsla(var(--accent-danger), 0.15)' : 'hsla(var(--accent-success), 0.15)',
                      color: role === 'ADMIN' ? 'hsl(var(--accent-danger))' : 'hsl(var(--accent-success))',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.15rem'
                    }}>
                      {role === 'ADMIN' && <Shield size={8} />}
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => logout()}
              className="btn btn-secondary" 
              style={{ 
                padding: '6px 12px', 
                fontSize: '0.8rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.35rem',
                backgroundColor: 'hsla(var(--text-primary), 0.05)',
                border: '1px solid hsl(var(--border-muted))'
              }}
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        ) : (
          <button 
            onClick={() => login()}
            className="btn btn-primary" 
            style={{ 
              padding: '6px 16px', 
              fontSize: '0.8rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.35rem',
              boxShadow: '0 0 12px hsla(var(--accent-primary), 0.3)'
            }}
          >
            <LogIn size={14} />
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};
