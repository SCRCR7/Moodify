import { useState } from "react";
import { Link } from "react-router";
import MoodDetector from "../features/Expression/Component/MoodDetector";
import { useSong } from "../features/song/hook/useSong";
import Song from "../features/song/pages/Song";
import "../features/song/style/song.scss";

const Home = () => {
  const { song, loading, handleGetSong } = useSong();
  const [mood, setMood] = useState("");
  const [error, setError] = useState("");

  // Find songs as soon as a mood is detected or chosen.
  async function handleMoodDetected(nextMood) {
    setMood(nextMood);
    setError("");

    try {
      await handleGetSong({ mood: nextMood });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "We couldn't load songs right now. Please try again.",
      );
    }
  }

  return (
    <main className="home-page">
      <header className="site-header">
        <a className="brand" href="/home" aria-label="Moodify home">
          <span className="brand-mark" aria-hidden="true">m</span>
          moodify<span className="brand-dot">.</span>
        </a>
        <nav className="header-navigation" aria-label="Main navigation">
          <Link className="nav-home-link" to="/home" aria-current="page">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
            </svg>
            <span>Home</span>
          </Link>
          <Link className="create-song-link" to="/create-song">
            <span className="create-song-plus" aria-hidden="true">+</span>
            <span>Add a song</span>
          </Link>
        </nav>
        <div className="header-pill">
          <span className="header-pill-dot" />
          <span>MOOD-BASED MUSIC</span>
        </div>
      </header>

      <MoodDetector onMoodDetected={handleMoodDetected} />
      <Song
        error={error}
        loading={loading}
        mood={mood}
        songs={song}
      />
      <footer className="site-footer">
        <span>MOODIFY</span>
        <span>Listen to what you feel.</span>
      </footer>
    </main>
  );
};

export default Home;
