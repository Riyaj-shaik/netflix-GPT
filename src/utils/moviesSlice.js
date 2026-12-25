import { createSlice } from "@reduxjs/toolkit";

const moviesSlice = createSlice({
  name: "movies",
  // lists: movies by category. trailers: videos by movie id, null when a movie has none.
  initialState: { lists: {}, errors: {}, trailers: {}, selected: null },
  reducers: {
    addMovies: (state, action) => {
      const { category, movies } = action.payload;
      state.lists[category] = movies;
      delete state.errors[category];
    },
    setMoviesError: (state, action) => {
      state.errors[action.payload] = true;
    },
    addTrailer: (state, action) => {
      const { movieId, video } = action.payload;
      state.trailers[movieId] = video;
    },
    selectMovie: (state, action) => {
      state.selected = action.payload;
    },
  },
});

export const { addMovies, setMoviesError, addTrailer, selectMovie } =
  moviesSlice.actions;
export default moviesSlice.reducer;
