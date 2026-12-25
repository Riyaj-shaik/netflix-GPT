import { useDispatch, useSelector } from "react-redux";
import { selectMovie } from "../utils/moviesSlice";
import { IMAGE_URL } from "../utils/constants";

const MovieRow = ({ title, category }) => {
  const dispatch = useDispatch();
  const movies = useSelector((store) => store.movies.lists[category]);
  const failed = useSelector((store) => store.movies.errors[category]);

  const showMovie = (movie) => {
    dispatch(selectMovie(movie));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section aria-label={title} className="px-10 py-4">
      <h2 className="text-white text-xl font-bold pb-3">{title}</h2>
      {failed && !movies && (
        <p className="text-gray-400 text-sm">Could not load these movies.</p>
      )}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {movies
          ?.filter((movie) => movie.poster_path)
          .map((movie) => (
            <button
              key={movie.id}
              onClick={() => showMovie(movie)}
              className="shrink-0 cursor-pointer rounded-md hover:opacity-75 focus:outline-2 focus:outline-white"
            >
              <img
                src={`${IMAGE_URL}/w185${movie.poster_path}`}
                alt={movie.title}
                loading="lazy"
                width="150"
                height="225"
                className="rounded-md"
              />
            </button>
          ))}
      </div>
    </section>
  );
};
export default MovieRow;
