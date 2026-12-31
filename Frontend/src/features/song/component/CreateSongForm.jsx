import { useRef, useState } from "react";
import { uploadSong } from "../services/songUpload.api";

const moods = [
  { name: "happy", label: "Happy", symbol: "☀" },
  { name: "sad", label: "Sad", symbol: "☁" },
  { name: "surprised", label: "Surprised", symbol: "✦" },
];

const CreateSongForm = () => {
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [mood, setMood] = useState("");
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function chooseFile(nextFile) {
    if (!nextFile) return;

    // The song API reads title and cover art from MP3 metadata.
    if (!nextFile.name.toLowerCase().endsWith(".mp3")) {
      setFile(null);
      setError("Please choose an MP3 file.");
      return;
    }

    setFile(nextFile);
    setError("");
    setSuccess("");
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    chooseFile(event.dataTransfer.files[0]);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Both the track and its mood are required by the upload API.
    if (!file || !mood) return;

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      const response = await uploadSong({ file, mood });
      setSuccess(response.message || "Your song is ready for its mood mix.");
      setFile(null);
      setMood("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (uploadError) {
      setError(
        uploadError.response?.data?.message ||
          "We couldn't upload that song. Please try again.",
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <form className="create-song-form" onSubmit={handleSubmit}>
      <div className="upload-field">
        <div className="field-heading">
          <span className="field-number">01</span>
          <div>
            <h2>Choose your track</h2>
            <p>MP3 file with a title and cover art embedded</p>
          </div>
        </div>

        <input
          accept=".mp3,audio/mpeg"
          className="visually-hidden"
          onChange={(event) => chooseFile(event.target.files[0])}
          ref={fileInputRef}
          type="file"
        />

        <button
          className={`drop-zone${dragging ? " is-dragging" : ""}${file ? " has-file" : ""}`}
          onClick={() => fileInputRef.current?.click()}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setDragging(false);
            }
          }}
          onDrop={handleDrop}
          type="button"
        >
          <span className="upload-icon" aria-hidden="true">
            {file ? "♫" : "↑"}
          </span>
          {file ? (
            <>
              <strong>{file.name}</strong>
              <span>{(file.size / (1024 * 1024)).toFixed(1)} MB · Click to replace</span>
            </>
          ) : (
            <>
              <strong>Drop your MP3 here</strong>
              <span>or <span className="browse-label">browse files</span></span>
            </>
          )}
        </button>
      </div>

      <div className="upload-field mood-field">
        <div className="field-heading">
          <span className="field-number">02</span>
          <div>
            <h2>Set the feeling</h2>
            <p>Which mood should this song belong to?</p>
          </div>
        </div>

        <div className="upload-moods" role="group" aria-label="Song mood">
          {moods.map((option) => (
            <button
              aria-pressed={mood === option.name}
              className={`upload-mood${mood === option.name ? " is-selected" : ""}`}
              key={option.name}
              onClick={() => {
                setMood(option.name);
                setError("");
                setSuccess("");
              }}
              type="button"
            >
              <span aria-hidden="true">{option.symbol}</span>
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="upload-feedback is-error" role="alert">{error}</p>}
      {success && <p className="upload-feedback is-success" role="status">{success}</p>}

      <div className="submit-row">
        <p>Your track will show up in its mood playlist.</p>
        <button
          className="upload-submit"
          disabled={!file || !mood || uploading}
          type="submit"
        >
          {uploading ? "Adding your song…" : "Add to Moodify"}
          {!uploading && <span aria-hidden="true"> ↗</span>}
        </button>
      </div>
    </form>
  );
};

export default CreateSongForm;
