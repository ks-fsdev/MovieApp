import "./App.css";
import Navbar from "./components/Navbar";
import Searchbar from "./components/Searchbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Search from "./pages/Search";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <div className="block md:hidden text-center mx-auto w-[80vw] my-5">
        <Searchbar />
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<Details />} />
        <Route path="/search/:query" element={<Search />} />
      </Routes>
    </>
  );
}

export default App;
