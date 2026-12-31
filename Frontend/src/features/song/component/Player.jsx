import { useState } from "react";

const Player = ({ song, index }) => {
  const [coverUnavailable, setCoverUnavailable] = useState(false);

  return (
    <article className="track-card">
      <div className="track-artwork">
        {!coverUnavailable && song.posterUrl ? (
          <img
            alt={`${song.title || "Song"} cover`}
            onError={() => setCoverUnavailable(true)}
            src={song.posterUrl}
          />
        ) : (
          <span aria-hidden="true">♫</span>
        )}
        <span className="track-number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="track-details">
        <h3>{song.title || "Untitled track"}</h3>
        <p>{song.mood || "Moodify selection"}</p>
      </div>
      <audio
        aria-label={`Play ${song.title || "untitled track"}`}
        controls
        preload="none"
        src={song.songUrl}
      >
        Your browser does not support audio playback.
      </audio>
    </article>
  );
};

export default Player;