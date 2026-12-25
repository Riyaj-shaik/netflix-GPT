import { useEffect } from "react";
import { useDispatch, useStore } from "react-redux";
import { addMovies, setMoviesError } from "../utils/moviesSlice";
import { fetchFromTMDB } from "../utils/tmdb";
import { MOVIE_ROWS } from "../utils/constants";

// Loads every row at once. Lists already in the store are not downloaded again.
const useMovieRows = () => {
  const dispatch = useDispatch();
  const store = useStore();

  useEffect(() => {
    MOVIE_ROWS.forEach(async ({ category }) => {
      if (store.getState().movies.lists[category]) return;
      try {
        const { results } = await fetchFromTMDB(`movie/${category}`);
        dispatch(addMovies({ category, movies: results }));
      } catch {
        dispatch(setMoviesError(category));
      }
    });
  }, [dispatch, store]);
};

export default useMovieRows;
