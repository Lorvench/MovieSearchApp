// import { create } from "zustand";
// import { fetchMovies, fetchTrendingMovies } from "../services/api";

// interface Movie {
//   id: number;
//   title: string;
//   poster_path: string;
//   release_date: string;
//   vote_average: number;
// }

// interface MovieState {
//   movies: Movie[];
//   trending: Movie[];
//   searchResults: Movie[]; // ✅ new
//   searchQuery: string;
//   recentSearches: string[];
//   setSearchQuery: (query: string) => void;
//   fetchSearchResults: (query: string) => Promise<void>;
//   fetchTrending: () => Promise<void>;
//   addRecentSearch: (query: string) => void;
// }

// export const useMovieStore = create<MovieState>((set) => ({
//   movies: [],
//   trending: [],
//   searchResults: [], // ✅ new
//   searchQuery: localStorage.getItem("searchQuery") || "",
//   recentSearches: JSON.parse(localStorage.getItem("recentSearches") || "[]"),

//   setSearchQuery: (query) => {
//     set({ searchQuery: query });
//     localStorage.setItem("searchQuery", query);
//   },

//   fetchSearchResults: async (query) => {
//     const data = await fetchMovies(query);
//     set({ searchResults: data.results }); // ✅ keep separate from movies
//   },

//   fetchTrending: async () => {
//     const data = await fetchTrendingMovies();
//     set({ trending: data });
//   },

//   addRecentSearch: (query) => {
//     set((state) => {
//       const updatedSearches = [
//         query,
//         ...state.recentSearches.filter((q) => q !== query),
//       ].slice(0, 5);
//       localStorage.setItem("recentSearches", JSON.stringify(updatedSearches));
//       return { recentSearches: updatedSearches };
//     });
//   },
// }));
// store/movieStore.ts
import { create } from "zustand";
import { fetchMovies, fetchTrendingMovies } from "../services/api";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}

interface MovieState {
  movies: Movie[];
  trending: Movie[];
  searchResults: Movie[];
  searchQuery: string;
  recentSearches: string[];
  isLoading: boolean;
  error: string | null;
  setSearchQuery: (query: string) => void;
  fetchSearchResults: (query: string) => Promise<void>;
  fetchTrending: () => Promise<void>;
  addRecentSearch: (query: string) => void;
}

export const useMovieStore = create<MovieState>((set) => ({
  movies: [],
  trending: [],
  searchResults: [],
  searchQuery: localStorage.getItem("searchQuery") || "",
  recentSearches: JSON.parse(localStorage.getItem("recentSearches") || "[]"),
  isLoading: false,
  error: null,

  setSearchQuery: (query) => {
    set({ searchQuery: query });
    localStorage.setItem("searchQuery", query);
  },

  fetchSearchResults: async (query) => {
    set({ isLoading: true, error: null });
    try {
      const data = await fetchMovies(query);
      set({ searchResults: data.results || [], isLoading: false });
      set((state) => {
        if (data.results.length > 0) {
          const updatedSearches = [
            query,
            ...state.recentSearches.filter((q) => q !== query),
          ].slice(0, 5);
          localStorage.setItem(
            "recentSearches",
            JSON.stringify(updatedSearches)
          );
          return { recentSearches: updatedSearches };
        }
        return state;
      });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  fetchTrending: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await fetchTrendingMovies();
      set({ trending: data, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  addRecentSearch: (query) => {
    set((state) => {
      const updatedSearches = [
        query,
        ...state.recentSearches.filter((q) => q !== query),
      ].slice(0, 5);
      localStorage.setItem("recentSearches", JSON.stringify(updatedSearches));
      return { recentSearches: updatedSearches };
    });
  },
}));
