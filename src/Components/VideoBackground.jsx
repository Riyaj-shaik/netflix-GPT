import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ movieId }) => {
  const trialerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieTrailer(movieId);

  return (
    <div className="w-screen z-0">
      <div className="relative h-screen w-screen overflow-hidden">
        <iframe
          className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          src={`https://www.youtube.com/embed/${trialerVideo?.key}?autoplay=1&mute=1&controls=0&cc_load_policy=0&rel=0`}
          title="YouTube video player"
          allow="autoplay; encrypted-media"
        ></iframe>
      </div>
    </div>
  );
};
export default VideoBackground;
