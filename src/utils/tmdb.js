import { API_OPTIONS } from "./constants";

const pending = new Map();

// Two components asking for the same path at the same time share one request.
export const fetchFromTMDB = (path) => {
  if (!pending.has(path)) {
    const request = fetch(`https://api.themoviedb.org/3/${path}`, API_OPTIONS)
      .then((response) => {
        if (!response.ok) throw new Error(`TMDB returned ${response.status}`);
        return response.json();
      })
      .finally(() => pending.delete(path));
    pending.set(path, request);
  }
  return pending.get(path);
};

export const pickTrailer = (videos) => {
  const youtube = videos.filter((video) => video.site === "YouTube");
  return youtube.find((video) => video.type === "Trailer") ?? youtube[0] ?? null;
};
