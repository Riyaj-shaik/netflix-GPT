import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";
import { IMAGE_URL } from "../utils/constants";

const VideoBackground = ({ movie }) => {
  const trailer = useSelector((store) => store.movies.trailers[movie.id]);

  useMovieTrailer(movie.id);

  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-black bg-cover bg-center"
      style={
        movie.backdrop_path && {
          backgroundImage: `url('${IMAGE_URL}/w1280${movie.backdrop_path}')`,
        }
      }
    >
      {trailer && (
        <iframe
          key={trailer.key}
          className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1&controls=0&cc_load_policy=0&rel=0`}
          title={`${movie.title} trailer`}
          allow="autoplay; encrypted-media"
        ></iframe>
      )}
    </div>
  );
};
export default VideoBackground;
