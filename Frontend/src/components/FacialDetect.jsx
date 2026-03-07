import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";

const moodMeta = {
  happy:     { label: "HAPPY",     color: "#FFD166", glow: "rgba(255,209,102,0.35)" },
  sad:       { label: "SAD",       color: "#74B3CE", glow: "rgba(116,179,206,0.35)" },
  angry:     { label: "ANGRY",     color: "#EF476F", glow: "rgba(239,71,111,0.35)"  },
  disgusted: { label: "DISGUSTED", color: "#9B5DE5", glow: "rgba(155,93,229,0.35)"  },
  fearful:   { label: "FEARFUL",   color: "#F8961E", glow: "rgba(248,150,30,0.35)"  },
  surprised: { label: "SURPRISED", color: "#43FFAF", glow: "rgba(67,255,175,0.35)"  },
  neutral:   { label: "NEUTRAL",   color: "#A8A8B3", glow: "rgba(168,168,179,0.35)" },
};

const FacialDetect = ({ setSong, onDetectAttempt }) => {
  const videoRef = useRef(null);
  const [mood, setMood] = useState("");
  const [detecting, setDetecting] = useState(false);
  const [progress, setProgress] = useState(0);

  const meta = moodMeta[mood] || null;

  const loadModels = async () => {
    const MODEL_URL = "/models";
    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    } catch (err) {
      console.error("Model loading error:", err);
    }
  };

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  const detectMood = async () => {
    if (!videoRef.current) return;
    try {
      const detection = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();
      if (!detection) { alert("No face detected. Try again."); return; }
      const expressions = detection.expressions;
      const maxExpression = Object.keys(expressions).reduce((a, b) =>
        expressions[a] > expressions[b] ? a : b
      );
      setMood(maxExpression);
      fetchSongs(maxExpression);
    } catch (err) {
      console.error("Detection error:", err);
    }
  };

  const fetchSongs = async (_expression) => {
    try {
      const res = await axios.get(`http://localhost:3000/songs?mood=${_expression}`);
      setSong(res.data.Songs);
    } catch (err) {
      console.error("Backend error:", err);
    }
  };

  const handleDetectClick = () => {
    // ── AUTH GATE: if not logged in, redirect to login ──
    if (onDetectAttempt && !onDetectAttempt()) return;
    // ───────────────────────────────────────────────────

    setDetecting(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 2;
      });
    }, 100);
    setTimeout(() => {
      detectMood();
      setDetecting(false);
      setProgress(0);
    }, 5000);
  };

  useEffect(() => {
    const init = async () => { await loadModels(); await startVideo(); };
    init();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&display=swap');

        .fd-root {
          min-height: 100vh;
          background: #080808;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'DM Mono', monospace;
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .fd-grain {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          opacity: 0.35;
        }

        .fd-scanlines {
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

        .fd-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 960px;
          border: 1px solid rgba(255,255,255,0.07);
          background: rgba(12,12,14,0.95);
          backdrop-filter: blur(20px);
        }

        .fd-header {
          padding: 2rem 2.5rem 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          display: flex;
          align-items: baseline;
          gap: 1.5rem;
        }

        .fd-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3.5rem;
          color: #fff;
          letter-spacing: 0.06em;
          line-height: 1;
          margin: 0;
        }

        .fd-subtitle {
          font-size: 0.65rem;
          color: rgba(255,255,255,0.25);
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .fd-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #43FFAF;
          box-shadow: 0 0 8px #43FFAF;
          animation: pulse-dot 2s infinite;
          margin-left: auto;
          flex-shrink: 0;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .fd-body {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
        }

        @media (max-width: 640px) {
          .fd-body { grid-template-columns: 1fr; }
        }

        .fd-video-wrap {
          position: relative;
          border-right: 1px solid rgba(255,255,255,0.06);
          overflow: hidden;
          aspect-ratio: 4/3;
        }

        .fd-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: saturate(0.7) contrast(1.1);
        }

        .fd-corner {
          position: absolute;
          width: 18px;
          height: 18px;
          border-color: rgba(255,255,255,0.4);
          border-style: solid;
        }
        .fd-corner-tl { top: 12px; left: 12px; border-width: 1px 0 0 1px; }
        .fd-corner-tr { top: 12px; right: 12px; border-width: 1px 1px 0 0; }
        .fd-corner-bl { bottom: 12px; left: 12px; border-width: 0 0 1px 1px; }
        .fd-corner-br { bottom: 12px; right: 12px; border-width: 0 1px 1px 0; }

        .fd-scan-line {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(67,255,175,0.6), transparent);
          animation: scan 3s linear infinite;
          pointer-events: none;
        }
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }

        .fd-overlay-label {
          position: absolute;
          bottom: 12px;
          left: 14px;
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.35);
          text-transform: uppercase;
        }

        .fd-right {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 2rem;
        }

        .fd-mood-block {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 0.6rem;
        }

        .fd-mood-eyebrow {
          font-size: 0.6rem;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.25);
          text-transform: uppercase;
        }

        .fd-mood-value {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 4.5rem;
          line-height: 1;
          letter-spacing: 0.04em;
          transition: color 0.6s ease, text-shadow 0.6s ease;
          color: ${meta ? meta.color : "rgba(255,255,255,0.1)"};
          text-shadow: ${meta ? `0 0 40px ${meta.glow}` : "none"};
        }

        .fd-mood-bar-wrap {
          height: 2px;
          background: rgba(255,255,255,0.07);
          margin-top: 0.5rem;
          overflow: hidden;
        }

        .fd-mood-bar {
          height: 100%;
          width: ${meta ? "100%" : "0%"};
          background: ${meta ? meta.color : "transparent"};
          transition: width 0.8s cubic-bezier(0.22,1,0.36,1), background 0.6s ease;
        }

        .fd-divider {
          height: 1px;
          background: rgba(255,255,255,0.05);
        }

        .fd-btn-area {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .fd-btn {
          position: relative;
          overflow: hidden;
          width: 100%;
          padding: 1rem 1.5rem;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.15);
          color: #fff;
          font-family: 'DM Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }

        .fd-btn:not(:disabled):hover {
          border-color: rgba(255,255,255,0.4);
          background: rgba(255,255,255,0.03);
        }

        .fd-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .fd-btn-fill {
          position: absolute;
          top: 0; left: 0;
          height: 100%;
          background: rgba(67,255,175,0.08);
          transition: width 0.1s linear;
          width: ${progress}%;
        }

        .fd-progress-text {
          font-size: 0.58rem;
          letter-spacing: 0.15em;
          color: rgba(255,255,255,0.2);
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .fd-progress-bar-wrap {
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.07);
          overflow: hidden;
        }

        .fd-progress-bar-fill {
          height: 100%;
          background: #43FFAF;
          transition: width 0.1s linear;
          width: ${progress}%;
          box-shadow: 0 0 6px rgba(67,255,175,0.6);
        }

        .fd-footer {
          padding: 1rem 2.5rem;
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .fd-footer-item {
          font-size: 0.55rem;
          letter-spacing: 0.18em;
          color: rgba(255,255,255,0.15);
          text-transform: uppercase;
        }

        .fd-footer-item span {
          color: rgba(255,255,255,0.4);
        }
      `}</style>

      <div className="fd-root">
        <div className="fd-grain" />
        <div className="fd-scanlines" />

        <div className="fd-card">

          {/* Header */}
          <div className="fd-header">
            <h1 className="fd-title">MOODCAST</h1>
            <p className="fd-subtitle">Affective Analysis System</p>
            <div className="fd-status-dot" />
          </div>

          {/* Body */}
          <div className="fd-body">

            {/* Video */}
            <div className="fd-video-wrap">
              <video ref={videoRef} autoPlay muted playsInline className="fd-video" />
              <div className="fd-corner fd-corner-tl" />
              <div className="fd-corner fd-corner-tr" />
              <div className="fd-corner fd-corner-bl" />
              <div className="fd-corner fd-corner-br" />
              {detecting && <div className="fd-scan-line" />}
              <div className="fd-overlay-label">LIVE · CAM-01</div>
            </div>

            {/* Right Panel */}
            <div className="fd-right">

              <div className="fd-mood-block">
                <p className="fd-mood-eyebrow">Detected State</p>
                <div
                  className="fd-mood-value"
                  style={{
                    color: meta ? meta.color : "rgba(255,255,255,0.1)",
                    textShadow: meta ? `0 0 40px ${meta.glow}` : "none",
                    transition: "color 0.6s ease, text-shadow 0.6s ease",
                  }}
                >
                  {meta ? meta.label : "———"}
                </div>
                <div className="fd-mood-bar-wrap">
                  <div
                    className="fd-mood-bar"
                    style={{
                      width: meta ? "100%" : "0%",
                      background: meta ? meta.color : "transparent",
                    }}
                  />
                </div>
              </div>

              <div className="fd-divider" />

              <div className="fd-btn-area">
                <button
                  className="fd-btn"
                  onClick={handleDetectClick}
                  disabled={detecting}
                >
                  <div
                    className="fd-btn-fill"
                    style={{ width: `${progress}%` }}
                  />
                  <span style={{ position: "relative", zIndex: 1 }}>
                    {detecting ? "READING SIGNAL..." : "INITIATE SCAN"}
                  </span>
                </button>

                {detecting && (
                  <div className="fd-progress-text">
                    <span>{progress}%</span>
                    <div className="fd-progress-bar-wrap">
                      <div
                        className="fd-progress-bar-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Footer */}
          <div className="fd-footer">
            <div className="fd-footer-item">MODEL <span>TINY-FACE-v1</span></div>
            <div className="fd-footer-item">ENGINE <span>FACE-API.JS</span></div>
            <div className="fd-footer-item" style={{ marginLeft: "auto" }}>
              STATUS <span>{detecting ? "SCANNING" : mood ? "LOCKED" : "STANDBY"}</span>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default FacialDetect;