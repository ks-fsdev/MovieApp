import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Moviecard from "../components/Moviecard";

function Search() {
  const { query } = useParams();
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/search/movie?api_key=1b278eed141ee0c6d2ac6474bf1d2d28&query=${query}`
      )
      .then((searchedMovies) => {
        setMovies(searchedMovies.data.results);
      });
  }, [query]);

  return (
    <div>
      {movies.length > 0 ? (
        <div className="p-3 md:p-7 flex flex-wrap gap-5 w-[90vw] mx-auto justify-around">
          {movies.map((movie) => (
            <Moviecard
              key={movie.id}
              poster={movie.poster_path}
              id={movie.id}
              title={movie.title}
            />
          ))}
        </div>
      ) : (
        <div className="w-full h-[600px] flex items-center justify-center">
          {`No results for ${query}. try again :(`}
        </div>
      )}
    </div>
  );
}

export default Search;
