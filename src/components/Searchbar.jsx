import { React, useState } from "react";
import { Link } from "react-router-dom";

function Searchbar() {
  const [search, setSearch] = useState("");

  const searchHandler = () => {
    setSearch;
    console.log(search);
  };
  return (
    <div className="flex">
      <input
        type="text"
        placeholder="Enter a movie..."
        onChange={searchHandler}
        id="searchInput"
        className="bg-neutral-700 p-3 w-full rounded-l-lg outline-0 focus:text-white text-neutral-300"
      />
      <button className="bg-red-900 py-3 px-5 rounded-r-lg hover:bg-red-700 cursor-pointer font-semibold active:bg-red-300 transition-all duration-300 ease-in-out">
        Search
      </button>
    </div>
  );
}

export default Searchbar;
