import axios from "axios";
import { useEffect, useState } from "react";
import Moviecard from "../components/Moviecard";

function Home() {
  let [movies, setMovies] = useState([]);
  let [loading, setLoading] = useState(true);
  useEffect(() => {
    axios
      .get(
        "https://api.themoviedb.org/3/movie/popular?api_key=1b278eed141ee0c6d2ac6474bf1d2d28&page=1"
      )
      .then((movies) => {
        setMovies(() => movies.data.results);
        setLoading(() => false);
      })
      .catch(() => {
        setLoading(() => true);
      });
  }, []);
  return loading ? (
    <div className="w-full h-[600px] flex items-center justify-center">
      Loading movies...
    </div>
  ) : (
    <div className="p-3 md:p-7 flex flex-wrap gap-5 w-[90vw] my-10 md:my-0 mx-auto justify-around">
      {movies.map((movie) => (
        <Moviecard
          key={movie.id}
          poster={movie.poster_path}
          id={movie.id}
          title={movie.title}
        />
      ))}
    </div>
  );
}

export default Home;
