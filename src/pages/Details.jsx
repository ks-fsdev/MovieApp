import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

function Details() {
  const [movie, setMovie] = useState({});
  const { id } = useParams();
  const query = `https://api.themoviedb.org/3/movie/${id}?api_key=1b278eed141ee0c6d2ac6474bf1d2d28`;
  useEffect(() => {
    axios.get(query).then((gotMovie) => {
      setMovie(gotMovie.data);
    });
  }, [id]);

  const imdbId = movie.imdb_id;
  const [imdb, setImdb] = useState({});

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?i=${imdbId}&apikey=97a31c`)
      .then((data) => {
        setImdb(data.data);
        console.log(data.data);
      });
  }, [imdbId]);

  return (
    <>
      <div className="flex md:flex-row flex-col gap-5 w-[70vw] md:my-15 mx-auto ">
        <div className="md:w-[50%] lg:w-[30%] flex items-center justify-center">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="rounded-lg md:w-90 w-full max-w-[300px] md:max-w-full"
          />
        </div>
        <div className="md:w-[50%] lg:w-[70%] h-full">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="text-neutral-500 my-5">
            <span className="text-red-700">{imdb.Released} </span> •{" "}
            <span className="text-red-700">
              {movie.genres && movie.genres.length > 0
                ? movie.genres.map((g) => g.name).join(", ")
                : "N/A"}
            </span>{" "}
            • <span className="text-red-700">IMDB {imdb.imdbRating}</span>
          </p>
          <p className="text-neutral-500 my-3">
            Language: <span className="text-white">{imdb.Language}</span>
          </p>
          <p className="text-neutral-500 my-3">
            Director: <span className="text-white">{imdb.Director}</span>
          </p>
          <p className="text-neutral-500 my-3">
            Writer: <span className="text-white">{imdb.Writer}</span>
          </p>
          <p className="text-neutral-500 my-3">
            Actors: <span className="text-white">{imdb.Actors}</span>
          </p>
          <p className="text-neutral-500 my-3">
            Producers:{" "}
            <span className="text-white">
              {movie.production_companies &&
              movie.production_companies.length > 0
                ? movie.production_companies.map((p) => p.name).join(", ")
                : "N/A"}
            </span>
          </p>
          <p className="text-white my-6 text-lg">{movie.overview}</p>
        </div>
      </div>
    </>
  );
}

export default Details;
