import React, { useState } from 'react';
import { UserRound, Lock, Eye, EyeOff, Smartphone, KeyRound, CheckCircle2, ArrowLeft } from 'lucide-react';
import { SwasthyaSetuLogo } from '../components/Logo';

export function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'otp' | 'forgot'
  const [identifier, setIdentifier] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const contact = identifier.trim() || '+91 98300 45120';
    onAuthenticated({
      identifier: contact,
      fullName: fullName.trim() || '',
      method: mode === 'signup' ? 'signup' : 'password',
      loggedInAt: new Date().toISOString(),
    }, mode === 'signup');
  };

  const handleSendOtp = () => {
    setErrorMsg('');
    if (!identifier.trim()) {
      setIdentifier('+91 98300 45120');
    }
    setOtpSent(true);
    setStatusMessage('Demo OTP sent to your mobile: use 1234 to verify.');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpInput.trim() !== '1234') {
      setErrorMsg('Please enter the 4-digit OTP (demo code: 1234).');
      return;
    }
    onAuthenticated({
      identifier: identifier.trim() || '+91 98300 45120',
      fullName: '',
      method: 'otp',
      loggedInAt: new Date().toISOString(),
    }, false);
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(`Password reset OTP link sent to ${identifier.trim() || 'your registered mobile/email'}.`);
  };

  return (
    <div
      className="screen-scroll-no-nav"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        minHeight: '100%',
        background: 'linear-gradient(180deg, #F4F7FA 0%, #EDF4FC 100%)',
      }}
    >
      {/* Top App Brand */}
      <div style={{ textAlign: 'center', marginBottom: '22px', marginTop: '8px' }}>
        <SwasthyaSetuLogo size={82} />
        <div
          style={{
            marginTop: '10px',
            fontSize: '12px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            color: '#1967D2',
          }}
        >
          SWASTHYA SETU
        </div>
        <h1
          style={{
            margin: '6px 0 4px',
            fontSize: '28px',
            fontWeight: 800,
            color: '#0F172A',
            letterSpacing: '-0.02em',
          }}
        >
          {mode === 'signup'
            ? 'Create Account'
            : mode === 'otp'
              ? 'OTP Verification'
              : mode === 'forgot'
                ? 'Reset Password'
                : 'Welcome Back'}
        </h1>
        <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>
          Chakpachuria &amp; Nearby Small-Town Care
        </p>
      </div>

      {/* Elevated White Card (matching Reference Image 1) */}
      <div className="clinical-card" style={{ padding: '22px 20px 24px' }}>
        {(mode === 'login' || mode === 'signup') && (
          <>
            {/* Segmented Toggle Pill */}
            <div className="segmented-track" style={{ marginBottom: '22px' }}>
              <button
                type="button"
                className={`segmented-btn ${mode === 'login' ? 'active' : ''}`}
                onClick={() => {
                  setMode('login');
                  setErrorMsg('');
                  setStatusMessage('');
                }}
              >
                Log In
              </button>
              <button
                type="button"
                className={`segmented-btn ${mode === 'signup' ? 'active' : ''}`}
                onClick={() => {
                  setMode('signup');
                  setErrorMsg('');
                  setStatusMessage('');
                }}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleLoginSubmit}>
              {mode === 'signup' && (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '18px' }}>
                  <div className="icon-badge" style={{ marginTop: '4px' }}>
                    <UserRound size={19} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label
                      htmlFor="auth-fullname"
                      style={{ display: 'block', fontSize: '14px', fontWeight: 700, color: '#0F172A' }}
                    >
                      Full Name
                    </label>
                    <input
                      id="auth-fullname"
                      type="text"
                      className="input-underline"
                      placeholder="e.g. Ratan Mondal"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Phone Number / Email */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '18px' }}>
                <div className="icon-badge" style={{ marginTop: '4px' }}>
                  <Smartphone size={19} />
                </div>
                <div style={{ flex: 1 }}>
                  <label
                    htmlFor="auth-identifier"
                    style={{ display: 'block', fontSize: '14px', fontWeight: 700, color: '#0F172A' }}
                  >
                    Phone Number / Email
                  </label>
                  <input
                    id="auth-identifier"
                    type="text"
                    className="input-underline"
                    placeholder="Phone Number / Email"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '10px' }}>
                <div className="icon-badge" style={{ marginTop: '4px' }}>
                  <Lock size={19} />
                </div>
                <div style={{ flex: 1 }}>
                  <label
                    htmlFor="auth-password"
                    style={{ display: 'block', fontSize: '14px', fontWeight: 700, color: '#0F172A' }}
                  >
                    Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      className="input-underline"
                      style={{ paddingRight: '34px' }}
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        border: 'none',
                        background: 'transparent',
                        color: '#64748B',
                        cursor: 'pointer',
                        padding: '4px',
                      }}
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              {mode === 'login' && (
                <div style={{ textAlign: 'right', marginBottom: '20px' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setStatusMessage('');
                    }}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: '#1967D2',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {mode === 'signup' && <div style={{ height: '14px' }} />}

              <button type="submit" className="btn-primary" style={{ marginBottom: '12px' }}>
                {mode === 'signup' ? 'Create Account & Continue' : 'Log In'}
              </button>

              {mode === 'login' ? (
                <button
                  type="button"
                  className="btn-mint"
                  onClick={() => {
                    setMode('signup');
                    setErrorMsg('');
                  }}
                >
                  Create New Account / Sign Up
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-mint"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                  }}
                >
                  Already have an Account? Log In
                </button>
              )}
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button
                type="button"
                onClick={() => {
                  setMode('otp');
                  setOtpSent(false);
                  setOtpInput('');
                  setErrorMsg('');
                  setStatusMessage('');
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#475569',
                  fontSize: '14px',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
              >
                Login with OTP
              </button>
            </div>
          </>
        )}

        {mode === 'otp' && (
          <div>
            <button
              type="button"
              onClick={() => setMode('login')}
              style={{
                border: 'none',
                background: 'transparent',
                color: '#1967D2',
                fontWeight: 700,
                fontSize: '13.5px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                marginBottom: '14px',
                padding: 0,
              }}
            >
              <ArrowLeft size={16} /> Back to Log In
            </button>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '18px' }}>
              <div className="icon-badge">
                <Smartphone size={19} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 700 }}>
                  Mobile Number
                </label>
                <input
                  type="text"
                  className="input-underline"
                  placeholder="+91 98300 45120"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </div>
            </div>

            {!otpSent ? (
              <button type="button" className="btn-primary" onClick={handleSendOtp}>
                Send 4-Digit OTP
              </button>
            ) : (
              <form onSubmit={handleVerifyOtp}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '16px' }}>
                  <div className="icon-badge">
                    <KeyRound size={19} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '14px', fontWeight: 700 }}>
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      className="input-underline"
                      placeholder="Enter 1234"
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                    />
                  </div>
                </div>
                <button type="submit" className="btn-primary">
                  Verify &amp; Log In
                </button>
              </form>
            )}
          </div>
        )}

        {mode === 'forgot' && (
          <form onSubmit={handleForgotSubmit}>
            <button
              type="button"
              onClick={() => setMode('login')}
              style={{
                border: 'none',
                background: 'transparent',
                color: '#1967D2',
                fontWeight: 700,
                fontSize: '13.5px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                marginBottom: '14px',
                padding: 0,
              }}
            >
              <ArrowLeft size={16} /> Back to Log In
            </button>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '18px' }}>
              <div className="icon-badge">
                <Smartphone size={19} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 700 }}>
                  Registered Phone or Email
                </label>
                <input
                  type="text"
                  className="input-underline"
                  placeholder="Enter phone number or email"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </div>
            </div>
            <button type="submit" className="btn-primary">
              Send Reset Instructions
            </button>
          </form>
        )}

        {statusMessage && (
          <div
            style={{
              marginTop: '14px',
              background: '#DCF5E5',
              color: '#14532D',
              padding: '10px 12px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
            <span>{statusMessage}</span>
          </div>
        )}

        {errorMsg && (
          <div
            style={{
              marginTop: '12px',
              background: '#FEE2E2',
              color: '#991B1B',
              padding: '10px 12px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            {errorMsg}
          </div>
        )}
      </div>

      <p
        style={{
          textAlign: 'center',
          fontSize: '12px',
          color: '#64748B',
          marginTop: '16px',
          padding: '0 12px',
        }}
      >
        Quick demo: tap <strong>Log In</strong> or <strong>Login with OTP</strong> to enter your Chakpachuria patient profile.
      </p>
    </div>
  );
}
