import { useSelector } from "react-redux";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";
import { MOVIE_ROWS } from "../utils/constants";

const MainContainer = () => {
  const { lists, selected } = useSelector((store) => store.movies);
  // The clicked movie, or the first movie of the first row that has loaded
  const firstLoaded = MOVIE_ROWS.find((row) => lists[row.category]?.length);
  const movie = selected ?? lists[firstLoaded?.category]?.[0];

  if (!movie) {
    return <div className="h-screen bg-black" />;
  }

  return (
    <div className="relative">
      <VideoTitle title={movie.title} overview={movie.overview} />
      <VideoBackground movie={movie} />
    </div>
  );
};
export default MainContainer;
