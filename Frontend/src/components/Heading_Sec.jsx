import React from 'react'

const Heading_Sec = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&display=swap');

        .hs-root {
          background: #080808;
          width: 100%;
        }

        .hs-wrap {
          position: relative;
          padding: 3rem 5rem 2rem;
          display: flex;
          align-items: flex-end;
          gap: 2rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .hs-wrap::before {
          content: '';
          position: absolute;
          top: 0; left: 5rem;
          width: 2px;
          height: 100%;
          background: linear-gradient(180deg, transparent, rgba(67,255,175,0.5), transparent);
          pointer-events: none;
        }

        .hs-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.25em;
          color: rgba(255,255,255,0.2);
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }

        .hs-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 4rem;
          letter-spacing: 0.06em;
          color: #ffffff;
          line-height: 1;
          margin: 0;
        }

        .hs-title span {
          color: #43FFAF;
          text-shadow: 0 0 30px rgba(67,255,175,0.4);
        }

        .hs-meta {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          padding-left: 2rem;
          border-left: 1px solid rgba(255,255,255,0.07);
          margin-bottom: 0.3rem;
        }

        .hs-meta-item {
          font-family: 'DM Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.18);
          text-transform: uppercase;
          white-space: nowrap;
        }

        .hs-meta-item span {
          color: rgba(255,255,255,0.45);
        }

        .hs-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #43FFAF;
          box-shadow: 0 0 8px #43FFAF;
          margin-left: auto;
          animation: hs-blink 2s infinite;
          flex-shrink: 0;
          align-self: flex-end;
          margin-bottom: 0.4rem;
        }

        @keyframes hs-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
      `}</style>

      <div className="hs-root">
        <section className="hs-wrap">
          <div>
            <p className="hs-eyebrow">Affective Analysis System ·</p>
            <h1 className="hs-title">LIVE MOOD<span>.</span></h1>
          </div>

          <div className="hs-meta">
            <p className="hs-meta-item">ENGINE <span>FACE-API</span></p>
            <p className="hs-meta-item">MODEL <span>TINY-FACE</span></p>
            <p className="hs-meta-item">STATUS <span>STANDBY</span></p>
          </div>

          <div className="hs-dot" />
        </section>
      </div>
    </>
  )
}

export default Heading_Sec