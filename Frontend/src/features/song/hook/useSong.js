import { useContext } from "react";
import { songContext } from "../song.context";
import { getSong } from "../services/song.api";

export function useSong() {
  const context = useContext(songContext);

  if (!context) {
    throw new Error("useSong must be used inside SongContextProvider");
  }

  const { loading, setLoading, song, setSong } = context;

  // Load songs for the selected mood and keep loading state in context.
  async function handleGetSong({ mood }) {
    setLoading(true);

    try {
      const response = await getSong({ mood });
      setSong(response.song ?? []);
      return response.song ?? [];
    } finally {
      setLoading(false);
    }
  }

  return {
    song,
    loading,
    handleGetSong,
  };
}
