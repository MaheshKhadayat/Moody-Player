import React, { useState } from 'react'

const Login = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    // Replace with your actual auth logic
    setTimeout(() => {
      setLoading(false)
      if (onLogin) onLogin({ email, password })
    }, 1500)
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&display=swap');

        .lg-root {
          min-height: 100vh;
          background: #080808;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Mono', monospace;
          position: relative;
          overflow: hidden;
        }

        .lg-grain {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          opacity: 0.35;
        }

        .lg-scanlines {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.08) 2px,
            rgba(0,0,0,0.08) 4px
          );
        }

        .lg-glow {
          position: fixed;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(67,255,175,0.04) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 0;
        }

        /* ── BACK BUTTON (only addition) ── */
        .lg-back {
          position: fixed;
          top: 2rem;
          left: 2.5rem;
          z-index: 10;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.52rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.2);
          background: transparent;
          border: 1px solid rgba(255,255,255,0.07);
          padding: 0.4rem 0.9rem;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
        }

        .lg-back:hover {
          color: rgba(255,255,255,0.6);
          border-color: rgba(255,255,255,0.2);
        }
        /* ─────────────────────────────── */

        .lg-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 420px;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(12,12,14,0.97);
        }

        .lg-card-header {
          padding: 2rem 2.5rem 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .lg-eyebrow {
          font-size: 0.52rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.2);
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }

        .lg-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3rem;
          letter-spacing: 0.06em;
          color: #fff;
          line-height: 1;
          margin: 0;
        }

        .lg-title span {
          color: #43FFAF;
          text-shadow: 0 0 24px rgba(67,255,175,0.4);
        }

        .lg-live {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.5rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.2);
          text-transform: uppercase;
        }

        .lg-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #43FFAF;
          box-shadow: 0 0 8px #43FFAF;
          animation: lg-blink 2s infinite;
        }

        @keyframes lg-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }

        .lg-body {
          padding: 2rem 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.8rem;
        }

        .lg-field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .lg-label {
          font-size: 0.52rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.25);
          text-transform: uppercase;
        }

        .lg-input {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          font-family: 'DM Mono', monospace;
          font-size: 0.85rem;
          letter-spacing: 0.05em;
          padding: 0.6rem 0;
          outline: none;
          transition: border-color 0.2s;
          width: 100%;
        }

        .lg-input::placeholder {
          color: rgba(255,255,255,0.12);
        }

        .lg-input:focus {
          border-bottom-color: #43FFAF;
          box-shadow: 0 1px 0 0 rgba(67,255,175,0.3);
        }

        .lg-footer {
          padding: 0 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .lg-btn {
          position: relative;
          overflow: hidden;
          width: 100%;
          padding: 1rem 1.5rem;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.15);
          color: #fff;
          font-family: 'DM Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }

        .lg-btn:hover:not(:disabled) {
          border-color: #43FFAF;
          background: rgba(67,255,175,0.05);
          color: #43FFAF;
        }

        .lg-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .lg-btn-fill {
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(67,255,175,0.06), transparent);
          animation: lg-shimmer 1.4s infinite;
        }

        @keyframes lg-shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }

        .lg-meta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.5rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.15);
          text-transform: uppercase;
        }

        .lg-meta-dot {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
        }
      `}</style>

      <div className="lg-root">
        <div className="lg-grain" />
        <div className="lg-scanlines" />
        <div className="lg-glow" />

        
        {onBack && (
          <button className="lg-back" onClick={onBack}>
            ← BACK TO HOME
          </button>
        )}
    

        <div className="lg-card">

          {/* Header */}
          <div className="lg-card-header">
            <div>
              <p className="lg-eyebrow">Affective Analysis System ·</p>
              <h1 className="lg-title">SIGN IN<span>.</span></h1>
            </div>
            <div className="lg-live">
              <div className="lg-dot" />
              SECURE
            </div>
          </div>

          {/* Fields */}
          <div className="lg-body">
            <div className="lg-field">
              <label className="lg-label">Email Address</label>
              <input
                className="lg-input"
                type="email"
                placeholder="user@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="lg-field">
              <label className="lg-label">Password</label>
              <input
                className="lg-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Submit */}
          <div className="lg-footer">
            <button
              className="lg-btn"
              onClick={handleSubmit}
              disabled={loading || !email || !password}
            >
              {loading && <div className="lg-btn-fill" />}
              <span style={{ position: 'relative', zIndex: 1 }}>
                {loading ? 'AUTHENTICATING...' : 'ACCESS SYSTEM'}
              </span>
            </button>

            <div className="lg-meta">
              <span>MOODCAST</span>
              <div className="lg-meta-dot" />
              <span>ENCRYPTED</span>
              <div className="lg-meta-dot" />
              <span>SESSION v2.1</span>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Login