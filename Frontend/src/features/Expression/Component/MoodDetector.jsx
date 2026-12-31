import { useEffect, useRef, useState } from "react";
import {
  detectExpression,
  loadModels,
  startCamera,
} from "../utils/useDetection";

const moods = [
  { name: "happy", label: "Happy", emoji: "☀" },
  { name: "sad", label: "Sad", emoji: "☁" },
  { name: "surprised", label: "Surprised", emoji: "✦" },
];

const MoodDetector = ({ onMoodDetected }) => {
  const videoRef = useRef(null);
  const [preparing, setPreparing] = useState(true);
  const [cameraReady, setCameraReady] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [selectedMood, setSelectedMood] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    let stopCamera;

    async function prepareDetector() {
      try {
        await loadModels();
        if (cancelled) return;

        stopCamera = await startCamera(videoRef);
        if (cancelled) {
          stopCamera();
          return;
        }

        await videoRef.current?.play();
        setCameraReady(true);
      } catch (error) {
        if (!cancelled) {
          stopCamera?.();
          setMessage(
            error.message || "Camera could not start. You can choose a mood below.",
          );
        }
      } finally {
        if (!cancelled) setPreparing(false);
      }
    }

    prepareDetector();

    return () => {
      cancelled = true;
      stopCamera?.();
    };
  }, []);

  // Pass the selected mood to Home so it can load matching songs.
  function chooseMood(mood) {
    setSelectedMood(mood);
    setMessage("");
    onMoodDetected(mood);
  }

  async function handleScan() {
    setDetecting(true);
    setMessage("");

    try {
      const mood = await detectExpression(videoRef);
      if (!mood) {
        setMessage("I couldn't see a face. Try again or choose a mood below.");
        return;
      }
      chooseMood(mood);
    } catch (error) {
      setMessage(error.message || "Mood scan failed. Please try again.");
    } finally {
      setDetecting(false);
    }
  }

  return (
    <section className="mood-detector" aria-labelledby="detector-title">
      <div className="detector-copy">
        <p className="eyebrow">YOUR MOOD, YOUR MUSIC</p>
        <h1 id="detector-title">
          Let your face
          <br />
          <span>pick the playlist.</span>
        </h1>
        <p className="detector-description">
          A quick expression scan finds the right soundtrack for how you feel.
          No camera? Pick a mood instead.
        </p>

        <div className="mood-choices" aria-label="Choose a mood">
          {moods.map((mood) => (
            <button
              className={`mood-choice${selectedMood === mood.name ? " is-selected" : ""}`}
              key={mood.name}
              onClick={() => chooseMood(mood.name)}
              type="button"
              aria-pressed={selectedMood === mood.name}
            >
              <span aria-hidden="true">{mood.emoji}</span>
              {mood.label}
            </button>
          ))}
        </div>
      </div>

      <div className="camera-card">
        <div className="camera-frame">
          <video
            aria-label="Live camera preview for mood detection"
            autoPlay
            muted
            playsInline
            ref={videoRef}
          />
          {!cameraReady && (
            <div className="camera-placeholder">
              <span className="camera-placeholder-icon" aria-hidden="true">
                ◉
              </span>
              <span>{preparing ? "Getting your camera ready…" : "Camera unavailable"}</span>
            </div>
          )}
          <span className={`camera-status${cameraReady ? " is-live" : ""}`}>
            <span />
            {cameraReady ? "CAMERA LIVE" : "CAMERA OFF"}
          </span>
        </div>

        <div className="camera-controls">
          <div>
            <p className="camera-label">MOOD SCAN</p>
            <p className="camera-hint">
              {selectedMood
                ? `Current mood: ${selectedMood}`
                : "Look at the camera to get started"}
            </p>
          </div>
          <button
            className="scan-button"
            disabled={!cameraReady || detecting}
            onClick={handleScan}
            type="button"
          >
            {detecting ? "Reading…" : "Scan my mood"}
            {!detecting && <span aria-hidden="true"> ↗</span>}
          </button>
        </div>
        {message && <p className="detector-message" role="status">{message}</p>}
      </div>
    </section>
  );
};

export default MoodDetector;
