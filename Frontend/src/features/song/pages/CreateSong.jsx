import { Link } from "react-router";
import CreateSongForm from "../component/CreateSongForm";
import "../style/create-song.scss";

const CreateSong = () => {
  return (
    <main className="create-song-page">
      <header className="create-song-header">
        <Link className="create-song-brand" to="/home">
          <span className="create-song-brand-mark" aria-hidden="true">m</span>
          moodify<span>.</span>
        </Link>
        <Link className="back-home-link" to="/home">
          <span aria-hidden="true">←</span> Back to home
        </Link>
      </header>

      <section className="create-song-intro">
        <p className="create-song-eyebrow">GROW THE MOOD LIBRARY</p>
        <h1>
          Add a song.
          <br />
          <span>Set the mood.</span>
        </h1>
        <p className="create-song-description">
          Put a great track in the right place. Add an MP3 and choose the mood
          where it belongs.
        </p>
      </section>

      <section className="create-song-panel" aria-label="Add a song">
        <CreateSongForm />
      </section>

      <footer className="create-song-footer">
        <span>MOODIFY</span>
        <span>Good music finds its feeling.</span>
      </footer>
    </main>
  );
};

export default CreateSong;
