import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import SearchBar from "./SearchBar";
// import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react"; // icons

const Header = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 bg-[#1a1a2e] p-4 flex justify-between items-center shadow-lg z-50">
      {}
      <h1
        onClick={() => navigate("/")}
        className="text-2xl font-bold text-accent cursor-pointer hover:text-white transition"
      >
        MovieSearch
      </h1>

      {}
      <div className="hidden md:flex flex-1 mx-4">
        <SearchBar />
      </div>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center space-x-2">
        {user ? (
          <>
            <button
              onClick={() => navigate("/favorites")}
              className="bg-accent text-white px-4 py-2 rounded hover:bg-opacity-80"
            >
              Favorites
            </button>
            {/* <ThemeToggle /> */}
            <button
              onClick={logout}
              className="bg-accent text-white px-4 py-2 rounded hover:bg-opacity-80"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-accent text-white px-4 py-2 rounded hover:bg-opacity-80"
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <X size={28} className="text-accent" />
          ) : (
            <Menu size={28} className="text-accent" />
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-[#1a1a2e] shadow-lg md:hidden p-4 space-y-4">
          {/* Mobile SearchBar */}
          <SearchBar />

          {/* Mobile Buttons */}
          <div className="flex flex-col space-y-2">
            {user ? (
              <>
                <button
                  onClick={() => {
                    navigate("/favorites");
                    setIsOpen(false);
                  }}
                  className="bg-accent text-white px-4 py-2 rounded hover:bg-opacity-80"
                >
                  Favorites
                </button>
                {/* <ThemeToggle /> */}
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="bg-accent text-white px-4 py-2 rounded hover:bg-opacity-80"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  navigate("/login");
                  setIsOpen(false);
                }}
                className="bg-accent text-white px-4 py-2 rounded hover:bg-opacity-80"
              >
                Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
