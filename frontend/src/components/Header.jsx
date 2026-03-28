import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLogOut, FiPlus, FiCode } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const initials = user.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(15,23,42,0.96)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 24px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}>

        {/* Brand */}
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
        }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '34px',
            height: '34px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
            color: '#fff',
            fontSize: '16px',
            flexShrink: 0,
          }}>
            <FiCode />
          </span>
          <span style={{
            fontSize: '16px',
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}>
            Snippet Safe<span style={{ color: '#818cf8' }}> Library</span>
          </span>
        </Link>

        {/* Actions */}
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>

            <Link to="/create" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
              color: '#fff',
              fontWeight: 600,
              fontSize: '13px',
              padding: '7px 16px',
              borderRadius: '8px',
              textDecoration: 'none',
              boxShadow: '0 2px 10px rgba(99,102,241,0.35)',
              transition: 'opacity 150ms, transform 150ms',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <FiPlus style={{ strokeWidth: 2.5 }} />
              <span>New Snippet</span>
            </Link>

            {/* Avatar + name chip */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '999px',
              padding: '5px 12px 5px 5px',
            }}>
              <span style={{
                width: '26px',
                height: '26px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#818cf8,#38bdf8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 700,
                color: '#fff',
                flexShrink: 0,
              }}>{initials}</span>
              <span style={{ fontSize: '13px', fontWeight: 500, color: '#cbd5e1', whiteSpace: 'nowrap' }}>
                {user.name}
              </span>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#94a3b8',
                fontWeight: 500,
                fontSize: '13px',
                padding: '7px 12px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'background 150ms, color 150ms, border-color 150ms',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(248,113,113,0.12)';
                e.currentTarget.style.borderColor = 'rgba(248,113,113,0.3)';
                e.currentTarget.style.color = '#f87171';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.color = '#94a3b8';
              }}
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
