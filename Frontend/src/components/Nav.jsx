import React from 'react'
import logo from '../assets/Logo.jpg'

const Nav = ({ onLogout }) => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&display=swap');

        .nav-root {
          width: 100%;
          background: #080808;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.9rem 5rem;
        }

        .nav-left {
          display: flex;
          align-items: center;
          gap: 1.2rem;
        }

        .nav-logo-wrap {
          position: relative;
          width: 36px;
          height: 36px;
          flex-shrink: 0;
        }

        .nav-logo-wrap::before {
          content: '';
          position: absolute;
          inset: -2px;
          border: 1px solid rgba(67,255,175,0.35);
          border-radius: 2px;
          pointer-events: none;
        }

        .nav-logo-wrap::after {
          content: '';
          position: absolute;
          inset: -5px;
          border: 1px solid rgba(67,255,175,0.1);
          border-radius: 3px;
          pointer-events: none;
        }

        .nav-logo {
          width: 36px;
          height: 36px;
          object-fit: cover;
          display: block;
          filter: saturate(0.6) contrast(1.1);
        }

        .nav-brand {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
        }

        .nav-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.5rem;
          letter-spacing: 0.1em;
          color: #fff;
          line-height: 1;
        }

        .nav-title span {
          color: #43FFAF;
          text-shadow: 0 0 20px rgba(67,255,175,0.4);
        }

        .nav-tagline {
          font-family: 'DM Mono', monospace;
          font-size: 0.5rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.2);
          text-transform: uppercase;
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-stat {
          font-family: 'DM Mono', monospace;
          font-size: 0.52rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.18);
          text-transform: uppercase;
          white-space: nowrap;
        }

        .nav-stat span {
          color: rgba(255,255,255,0.4);
        }

        .nav-divider {
          width: 1px;
          height: 18px;
          background: rgba(255,255,255,0.07);
        }

        .nav-live {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.52rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.25);
          text-transform: uppercase;
        }

        .nav-live-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #43FFAF;
          box-shadow: 0 0 8px #43FFAF;
          animation: nav-blink 2s infinite;
        }

        @keyframes nav-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }

        .nav-logout {
          font-family: 'DM Mono', monospace;
          font-size: 0.52rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          background: transparent;
          border: 1px solid rgba(255,255,255,0.08);
          padding: 0.4rem 0.9rem;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }

        .nav-logout:hover {
          border-color: rgba(239,71,111,0.4);
          color: rgba(239,71,111,0.7);
        }
      `}</style>

      <nav className="nav-root">
        <div className="nav-inner">

          {/* Left */}
          <div className="nav-left">
            <div className="nav-logo-wrap">
              <img src={logo} alt="logo" className="nav-logo" />
            </div>
            <div className="nav-brand">
              <h2 className="nav-title">MOODY<span>.</span></h2>
              <p className="nav-tagline">Emotion-Driven Player</p>
            </div>
          </div>

          {/* Right */}
          <div className="nav-right">
            <div className="nav-stat">SESSION <span>ACTIVE</span></div>
            <div className="nav-divider" />
            <div className="nav-stat">BUILD <span>v2.1.0</span></div>
            <div className="nav-divider" />
            <div className="nav-live">
              <div className="nav-live-dot" />
              LIVE
            </div>
            <div className="nav-divider" />
            <button className="nav-logout" onClick={onLogout}>
              END SESSION
            </button>
          </div>

        </div>
      </nav>
    </>
  )
}

export default Nav