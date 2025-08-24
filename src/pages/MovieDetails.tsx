import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // ✅ added useNavigate
import { fetchMovieDetails } from "../services/api";
import { useAuthStore } from "../store/authStore";
import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import Header from "../components/Header";
import { motion } from "framer-motion";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  overview: string;
  release_date: string;
  vote_average: number;
  genres: { id: number; name: string }[];
}

const MovieDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthStore();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const navigate = useNavigate(); // ✅ added

  useEffect(() => {
    const loadMovie = async () => {
      if (id) {
        const data = await fetchMovieDetails(parseInt(id));
        setMovie(data);
      }
    };

    const checkFavorite = async () => {
      if (user && id) {
        const q = firebase
          .firestore()
          .collection("favorites")
          .where("userId", "==", user.uid)
          .where("id", "==", parseInt(id));
        const querySnapshot = await q.get();
        setIsFavorite(!querySnapshot.empty);
      }
    };

    loadMovie();
    checkFavorite();
  }, [id, user]);

  const handleFavorite = async () => {
    if (!user) {
      alert("Please log in to add to favorites.");
      return;
    }

    try {
      if (isFavorite) {
        const q = firebase
          .firestore()
          .collection("favorites")
          .where("userId", "==", user.uid)
          .where("id", "==", movie?.id);
        const querySnapshot = await q.get();
        querySnapshot.forEach(async (doc) => await doc.ref.delete());
        setIsFavorite(false);
      } else {
        await firebase.firestore().collection("favorites").add({
          userId: user.uid,
          id: movie?.id,
          title: movie?.title,
          poster_path: movie?.poster_path,
          vote_average: movie?.vote_average,
        });
        setIsFavorite(true);
      }
    } catch (error) {
      console.error("Error updating favorites:", error);
    }
  };

  if (!movie) {
    return (
      <div className="min-h-screen bg-primary">
        <Header />
        <div className="container mx-auto p-4">
          <p className="text-white">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary">
      <Header />

      <div className="container mx-auto p-4">
        {/* ✅ Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 px-4 py-2 bg-accent text-white rounded hover:bg-opacity-80 shadow-md"
        >
          Back
        </button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row gap-6"
        >
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full md:w-1/3 rounded-lg shadow-lg"
          />
          <div className="flex-1 text-white">
            <h2 className="text-3xl font-bold mb-2">{movie.title}</h2>
            <p className="text-gray-400 mb-2">
              {movie.release_date} •{" "}
              {movie.genres.map((g) => g.name).join(", ")} •{" "}
              {movie.vote_average.toFixed(1)}/10⭐
            </p>
            <p className="mb-4">{movie.overview}</p>
            <button
              onClick={handleFavorite}
              className={`px-4 py-2 rounded ${
                isFavorite ? "bg-red-600" : "bg-accent"
              } text-white hover:bg-opacity-80`}
            >
              {isFavorite ? "Remove from Favorites ✖" : "Add to Favorites ✅"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MovieDetails;
