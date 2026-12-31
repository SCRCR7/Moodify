import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

// Send the audio file as multipart form data with its selected mood.
export async function uploadSong({ file, mood }) {
  const formData = new FormData();
  formData.append("song", file);

  const response = await api.post("/api/song", formData, {
    params: { mood },
  });

  return response.data;
}
