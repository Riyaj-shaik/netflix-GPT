import { useEffect } from "react";
import { useDispatch, useStore } from "react-redux";
import { addTrailer } from "../utils/moviesSlice";
import { fetchFromTMDB, pickTrailer } from "../utils/tmdb";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();
  const store = useStore();

  useEffect(() => {
    if (movieId in store.getState().movies.trailers) return;
    fetchFromTMDB(`movie/${movieId}/videos`)
      .then(({ results }) =>
        dispatch(addTrailer({ movieId, video: pickTrailer(results) })),
      )
      .catch(() => {}); // The backdrop image stays on screen
  }, [movieId, dispatch, store]);
};

export default useMovieTrailer;
