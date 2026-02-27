import React, { useState } from 'react';

const MoodSongs = ({ song }) => {
  const [isPlaying, setIsPlaying] = useState(null); // store which index is playing

  const togglePlay = (index) => {
    const audioEl = document.getElementById(`audio-${index}`);

    if (isPlaying === index) {
      // Pause if same song clicked again
      audioEl.pause();
      setIsPlaying(null);
    } else {
      // Pause any other playing song
      if (isPlaying !== null) {
        const prevAudio = document.getElementById(`audio-${isPlaying}`);
        prevAudio.pause();
      }

      // Play this one
      audioEl.play();
      setIsPlaying(index);
    }
  };

  return (
    <div className="ml-20 mr-20 mt-10">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        Recommended Songs
      </h2>

      {song.map((s, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-4 mb-3 border rounded-2xl shadow-sm hover:shadow-md transition"
        >
          <div>
            <h2 className="text-lg font-medium text-gray-900">{s.title}</h2>
            <h3 className="text-sm text-gray-500">{s.artist}</h3>
          </div>

          <div className="flex gap-3 text-3xl text-blue-600 cursor-pointer">
            <audio id={`audio-${index}`} src={s.url}></audio>
            {isPlaying === index ? (
              <i
                className="ri-pause-circle-fill"
                onClick={() => togglePlay(index)}
              ></i>
            ) : (
              <i
                className="ri-play-circle-fill"
                onClick={() => togglePlay(index)}
              ></i>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MoodSongs;
