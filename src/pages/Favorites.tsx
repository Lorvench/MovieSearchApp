import { useEffect, useState } from "react";
import { useAuthStore } from "../store/authStore";
import { db } from "../services/firebase";
import MovieCard from "../components/MovieCard";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

interface FavoriteMovie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
}

const Favorites = () => {
  const { user } = useAuthStore();
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchFavorites = async () => {
      try {
        const q = db.collection("favorites").where("userId", "==", user.uid);
        const querySnapshot = await q.get();
        const favoriteMovies: FavoriteMovie[] = [];
        querySnapshot.forEach((doc) => {
          favoriteMovies.push(doc.data() as FavoriteMovie);
        });
        setFavorites(favoriteMovies);
      } catch (error) {
        console.error("Error fetching favorites:", error);
      }
    };

    fetchFavorites();
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-primary">
      <Header />
      <div className="container mx-auto p-4">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 px-4 py-2 bg-accent text-white rounded hover:bg-opacity-80"
        >
          Back
        </button>

        <h2 className="text-2xl font-bold mb-4 text-white">Your Favorites</h2>

        {favorites.length === 0 ? (
          <p className="text-gray-400">No favorite movies yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
