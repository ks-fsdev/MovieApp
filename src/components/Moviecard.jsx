import React from "react";
import { Link } from "react-router-dom";
import Details from "../pages/Details";
function Moviecard({ poster, id, title }) {
  return (
    <Link to={`/${id}`}>
      <div className="w-[200px] md:w-[250px] md:mb-15 mb-5 rounded-lg overflow-hidden hover:scale-[1.05]  transition-all duration-300 ease-out">
        <img
          src={`https://image.tmdb.org/t/p/w500${poster}`}
          className="w-full"
          alt={title}
        />
      </div>
    </Link>
  );
}

export default Moviecard;
