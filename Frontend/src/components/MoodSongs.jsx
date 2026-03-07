import React, { useState } from 'react';

const MoodSongs = ({ song }) => {
  const [isPlaying, setIsPlaying] = useState(null);

  const togglePlay = (index) => {
    const audioEl = document.getElementById(`audio-${index}`);

    if (isPlaying === index) {
      audioEl.pause();
      setIsPlaying(null);
    } else {
      if (isPlaying !== null) {
        const prevAudio = document.getElementById(`audio-${isPlaying}`);
        prevAudio.pause();
      }
      audioEl.play();
      setIsPlaying(index);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&display=swap');

        .ms-root {
          background: #080808;
          min-height: 100%;
          padding: 3rem 5rem;
        }

        .ms-header {
          display: flex;
          align-items: baseline;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .ms-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3rem;
          letter-spacing: 0.06em;
          color: #fff;
          line-height: 1;
          margin: 0;
        }

        .ms-title span {
          color: #43FFAF;
          text-shadow: 0 0 24px rgba(67,255,175,0.4);
        }

        .ms-count {
          font-family: 'DM Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.2);
          text-transform: uppercase;
        }

        .ms-row {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.2rem 1.5rem;
          margin-bottom: 0.6rem;
          border: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.02);
          transition: border-color 0.2s, background 0.2s;
          gap: 1rem;
        }

        .ms-row:hover {
          border-color: rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
        }

        .ms-row.playing {
          border-color: rgba(67,255,175,0.25);
          background: rgba(67,255,175,0.04);
        }

        .ms-row.playing::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: #43FFAF;
          box-shadow: 0 0 10px rgba(67,255,175,0.6);
        }

        .ms-index {
          font-family: 'DM Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.15);
          width: 24px;
          flex-shrink: 0;
        }

        .ms-info {
          flex: 1;
          min-width: 0;
        }

        .ms-song-title {
          font-family: 'DM Mono', monospace;
          font-size: 0.8rem;
          letter-spacing: 0.08em;
          color: #fff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 0.2rem;
        }

        .ms-artist {
          font-family: 'DM Mono', monospace;
          font-size: 0.58rem;
          letter-spacing: 0.15em;
          color: rgba(255,255,255,0.25);
          text-transform: uppercase;
        }

        .ms-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        .ms-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border: 1px solid rgba(255,255,255,0.1);
          background: transparent;
          color: rgba(255,255,255,0.35);
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
          font-size: 1rem;
        }

        .ms-btn:hover {
          border-color: rgba(255,255,255,0.3);
          color: rgba(255,255,255,0.8);
          background: rgba(255,255,255,0.04);
        }

        .ms-btn-play {
          width: 38px;
          height: 38px;
          border: 1px solid rgba(67,255,175,0.3);
          color: #43FFAF;
          font-size: 1.1rem;
        }

        .ms-btn-play:hover {
          border-color: #43FFAF;
          background: rgba(67,255,175,0.08);
          color: #43FFAF;
          box-shadow: 0 0 14px rgba(67,255,175,0.2);
        }

        .ms-btn-play.active {
          border-color: #43FFAF;
          background: rgba(67,255,175,0.1);
          box-shadow: 0 0 18px rgba(67,255,175,0.3);
          color: #43FFAF;
        }

        .ms-bars {
          display: flex;
          align-items: flex-end;
          gap: 2px;
          height: 14px;
          margin-right: 0.3rem;
        }

        .ms-bar {
          width: 3px;
          background: #43FFAF;
          border-radius: 1px;
          animation: bar-dance 0.8s ease-in-out infinite alternate;
        }

        .ms-bar:nth-child(1) { animation-delay: 0s;    height: 40%; }
        .ms-bar:nth-child(2) { animation-delay: 0.15s; height: 80%; }
        .ms-bar:nth-child(3) { animation-delay: 0.3s;  height: 55%; }
        .ms-bar:nth-child(4) { animation-delay: 0.1s;  height: 100%; }

        @keyframes bar-dance {
          from { transform: scaleY(0.3); }
          to   { transform: scaleY(1); }
        }
      `}</style>

      <div className="ms-root">

        {/* Header */}
        <div className="ms-header">
          <h2 className="ms-title">QUEUE<span>.</span></h2>
          <p className="ms-count">{song?.length || 0} tracks loaded</p>
        </div>

        {/* Song rows */}
        {song && song.map((s, index) => (
          <div
            key={index}
            className={`ms-row ${isPlaying === index ? 'playing' : ''}`}
          >
            {/* Index */}
            <span className="ms-index">
              {String(index + 1).padStart(2, '0')}
            </span>

            {/* Equalizer bars when playing */}
            {isPlaying === index && (
              <div className="ms-bars">
                <div className="ms-bar" />
                <div className="ms-bar" />
                <div className="ms-bar" />
                <div className="ms-bar" />
              </div>
            )}

            {/* Info */}
            <div className="ms-info">
              <p className="ms-song-title">{s.title}</p>
              <p className="ms-artist">{s.artist}</p>
            </div>

            {/* Controls */}
            <div className="ms-controls">
              <audio id={`audio-${index}`} src={s.url} />

              {/* Prev */}
              <button className="ms-btn" title="Previous">
                <i className="ri-skip-back-fill" />
              </button>

              {/* Play / Pause */}
              <button
                className={`ms-btn ms-btn-play ${isPlaying === index ? 'active' : ''}`}
                onClick={() => togglePlay(index)}
                title={isPlaying === index ? 'Pause' : 'Play'}
              >
                {isPlaying === index
                  ? <i className="ri-pause-fill" />
                  : <i className="ri-play-fill" />
                }
              </button>

              {/* Next */}
              <button className="ms-btn" title="Next">
                <i className="ri-skip-forward-fill" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default MoodSongs;