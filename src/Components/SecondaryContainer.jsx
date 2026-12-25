import MovieRow from "./MovieRow";
import { MOVIE_ROWS } from "../utils/constants";

const SecondaryContainer = () => {
  return (
    <div className="bg-black relative z-50 py-6">
      {MOVIE_ROWS.map((row) => (
        <MovieRow key={row.category} {...row} />
      ))}
    </div>
  );
};
export default SecondaryContainer;
