import { React, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Searchbar() {
  const navigate = useNavigate();
  let [search, setSearch] = useState("");
  let { register, handleSubmit } = useForm();
  const searchHandler = (data) => {
    setSearch(data);
    navigate(`/search/${encodeURIComponent(data.search.trim())}`);
  };

  return (
    <form className="flex" onSubmit={handleSubmit(searchHandler)}>
      <input
        {...register("search")}
        type="text"
        placeholder="Enter a movie..."
        id="searchInput"
        className="bg-neutral-700 py-3 px-5 w-full rounded-l-lg outline-0 focus:text-white text-neutral-300"
      />
      <input
        type="submit"
        placeholder="Submit"
        className="bg-red-900 py-3 px-5 rounded-r-lg hover:bg-red-700 cursor-pointer font-semibold active:bg-red-300 transition-all duration-300 ease-in-out"
      />
    </form>
  );
}

export default Searchbar;
