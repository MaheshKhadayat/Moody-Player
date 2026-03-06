import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";

const FacialDetect = ({ setSong }) => {
  const videoRef = useRef(null);

  const [mood, setMood] = useState("");
  const [detecting, setDetecting] = useState(false);

  const loadModels = async () => {
    const MODEL_URL = "/models";

    try {
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      console.log("Models loaded");
    } catch (err) {
      console.error("Model loading error:", err);
    }
  };

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  const detectMood = async () => {
    if (!videoRef.current) return;

    try {
      const detection = await faceapi
        .detectSingleFace(
          videoRef.current,
          new faceapi.TinyFaceDetectorOptions()
        )
        .withFaceExpressions();

      if (!detection) {
        alert("No face detected. Try again.");
        return;
      }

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
      const res = await axios.get(
        `http://localhost:3000/songs?mood=${_expression}`
      );

      setSong(res.data.Songs);
    } catch (err) {
      console.error("Backend error:", err);
    }
  };

  const handleDetectClick = () => {
    setDetecting(true);

    setTimeout(() => {
      detectMood();
      setDetecting(false);
    }, 5000);
  };

  useEffect(() => {
    const init = async () => {
      await loadModels();
      await startVideo();
    };

    init();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white p-8 rounded-xl shadow-md">

      <h2 className="text-2xl font-semibold text-gray-800 mb-8">
        Live Mood Detection
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Webcam */}
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="rounded-lg shadow-md w-full"
        />

        {/* Mood Info */}
        <div className="flex flex-col items-center gap-6">

          <h3 className="text-xl font-medium text-gray-700">
            Detected Mood:
            <span className="ml-2 text-blue-600 font-semibold">
              {mood || "Waiting..."}
            </span>
          </h3>

          <button
            onClick={handleDetectClick}
            disabled={detecting}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Detect Mood
          </button>

          {detecting && (
            <p className="text-gray-500 text-sm">
              Detecting mood... please wait
            </p>
          )}

        </div>
      </div>
    </div>
  );
};

export default FacialDetect;