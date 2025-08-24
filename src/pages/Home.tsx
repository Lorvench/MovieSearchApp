import { useEffect } from "react";
import { useMovieStore } from "../store/movieStore";
import MovieCard from "../components/MovieCard";
import Header from "../components/Header";

const Home = () => {
  const { trending, fetchTrending } = useMovieStore();

  useEffect(() => {
    fetchTrending();
  }, [fetchTrending]);

  return (
    <div className="min-h-screen bg-primary">
      <Header />
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Trending Movies</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {trending.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
