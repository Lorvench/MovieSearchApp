// components/SearchResults.tsx
import { useMovieStore } from "../store/movieStore";
import MovieCard from "./MovieCard";
import Header from "./Header";

const SearchResults = () => {
  const { searchResults, isLoading, error, searchQuery } = useMovieStore();

  return (
    <div className="min-h-screen bg-primary">
      <Header />
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4 text-white">
          Search Results for "{searchQuery}"
        </h2>
        {isLoading && <div className="text-white">Loading...</div>}
        {error && <div className="text-red-500">Error: {error}</div>}
        {!isLoading && !error && !searchResults.length && searchQuery && (
          <div className="text-white">No results found for "{searchQuery}"</div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {searchResults.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
