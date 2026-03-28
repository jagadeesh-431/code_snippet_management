import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FiUser, FiMail, FiLock, FiCode, FiAlertCircle } from 'react-icons/fi';

const InputField = ({ id, label, type, value, onChange, placeholder, icon: Icon, required }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label htmlFor={id} style={{
        display: 'block', marginBottom: '7px',
        fontSize: '11px', fontWeight: 700, color: '#64748b',
        textTransform: 'uppercase', letterSpacing: '0.08em',
      }}>
        {label}
      </label>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '10px',
        background: focused ? '#fff' : '#f8fafc',
        border: `1.5px solid ${focused ? '#6366f1' : '#e2e8f0'}`,
        borderRadius: '10px',
        padding: '11px 14px',
        transition: 'all 150ms',
        boxShadow: focused ? '0 0 0 3px rgba(99,102,241,0.12)' : 'none',
      }}>
        {Icon && <Icon style={{ color: focused ? '#6366f1' : '#94a3b8', fontSize: '15px', flexShrink: 0, transition: 'color 150ms' }} />}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1, border: 'none', background: 'transparent',
            fontSize: '14px', color: '#0f172a', outline: 'none',
          }}
        />
      </div>
    </div>
  );
};

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0c2340 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 16px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '-80px', right: '-80px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle,rgba(99,102,241,0.2),transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-100px', left: '-80px',
        width: '450px', height: '450px', borderRadius: '50%',
        background: 'radial-gradient(circle,rgba(6,182,212,0.15),transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="fade-up" style={{
        width: '100%',
        maxWidth: '420px',
        background: 'rgba(255,255,255,0.97)',
        borderRadius: '20px',
        boxShadow: '0 24px 80px rgba(0,0,0,0.4), 0 4px 24px rgba(0,0,0,0.2)',
        overflow: 'hidden',
      }}>
        <div style={{ height: '4px', background: 'linear-gradient(90deg,#6366f1,#06b6d4)' }} />

        <div style={{ padding: '36px 36px 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              width: '52px', height: '52px', borderRadius: '15px',
              background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
              color: '#fff', fontSize: '22px',
              boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
              marginBottom: '16px',
            }}>
              <FiCode />
            </span>
            <p style={{ fontSize: '11px', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '6px' }}>
              Create Account
            </p>
            <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em' }}>
              Start your snippet vault
            </h1>
            <p style={{ fontSize: '13px', color: '#64748b', marginTop: '6px' }}>
              Build a personal library of reliable code patterns.
            </p>
          </div>

          {error && (
            <div style={{
              display: 'flex', alignItems: 'flex-start', gap: '8px',
              background: '#fef2f2', border: '1px solid #fecaca',
              borderRadius: '10px', padding: '12px 14px',
              marginBottom: '20px', color: '#dc2626', fontSize: '13px', fontWeight: 500,
            }}>
              <FiAlertCircle style={{ flexShrink: 0, marginTop: '1px' }} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <InputField id="name" label="Full Name" type="text" value={name}
              onChange={e => setName(e.target.value)} placeholder="John Doe" icon={FiUser} required />
            <InputField id="email" label="Email" type="email" value={email}
              onChange={e => setEmail(e.target.value)} placeholder="you@example.com" icon={FiMail} required />
            <InputField id="password" label="Password" type="password" value={password}
              onChange={e => setPassword(e.target.value)} placeholder="••••••••" icon={FiLock} required />
            <InputField id="confirmPassword" label="Confirm Password" type="password" value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)} placeholder="••••••••" icon={FiLock} required />

            <button
              type="submit"
              disabled={isLoading}
              style={{
                marginTop: '6px',
                width: '100%',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
                color: '#fff', fontWeight: 700, fontSize: '14px',
                padding: '13px',
                borderRadius: '10px',
                border: 'none',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.65 : 1,
                boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
                transition: 'opacity 150ms',
              }}
            >
              {isLoading ? (
                <span style={{
                  width: '16px', height: '16px', borderRadius: '50%',
                  border: '2px solid rgba(255,255,255,0.4)',
                  borderTopColor: '#fff',
                  display: 'inline-block',
                  animation: 'spin-slow 0.7s linear infinite',
                }} />
              ) : null}
              {isLoading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <p style={{ marginTop: '22px', textAlign: 'center', fontSize: '13px', color: '#64748b' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ fontWeight: 700, color: '#6366f1', textDecoration: 'none' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
