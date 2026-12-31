import Player from "../component/Player";

const Song = ({ mood, songs = [], loading, error }) => {
  if (!mood) return null;

  return (
    <section className="song-section" aria-labelledby="songs-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A SOUNDTRACK FOR RIGHT NOW</p>
          <h2 id="songs-title">
            Your <span>{mood}</span> mix
          </h2>
        </div>
        {!loading && !error && songs.length > 0 && (
          <span className="song-count">
            {songs.length} {songs.length === 1 ? "TRACK" : "TRACKS"}
          </span>
        )}
      </div>

      {loading && (
        <div className="song-message" role="status">
          Finding songs for your mood…
        </div>
      )}
      {!loading && error && (
        <div className="song-message is-error" role="alert">{error}</div>
      )}
      {!loading && !error && songs.length === 0 && (
        <div className="song-message">
          No songs for this mood yet. Try another mood.
        </div>
      )}
      {!loading && !error && songs.length > 0 && (
        <div className="song-list">
          {songs.map((track, index) => (
            <Player key={track._id || track.songUrl || index} song={track} index={index} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Song;
