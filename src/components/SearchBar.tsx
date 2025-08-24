import { useMovieStore } from "../store/movieStore";
import { useNavigate } from "react-router-dom";
import React from "react";

const SearchBar = () => {
  const { searchQuery, setSearchQuery, fetchSearchResults } = useMovieStore();
  const navigate = useNavigate();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      await fetchSearchResults(searchQuery);
      navigate("/search");
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-1 mx-4">
      <input
        type="text"
        value={searchQuery}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setSearchQuery(e.target.value)
        }
        placeholder="Search movies..."
        className="w-full px-4 py-2 rounded-lg border border-gray-400 focus:border-1 focus:border-accent focus:ring-2 focus:ring-accent/40 outline-none transition"
      />
      <button
        type="submit"
        className="ml-2 bg-accent text-white px-4 py-2 rounded hover:bg-opacity-80"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
