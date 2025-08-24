// import { useEffect, useState } from "react";

// const ThemeToggle = () => {
//   // default = dark if nothing saved in localStorage
//   const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

//   useEffect(() => {
//     if (theme === "dark") {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   return (
//     <button
//       onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
//       className="px-4 py-2 rounded bg-accent text-white dark:bg-secondary"
//     >
//       {theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}
//     </button>
//   );
// };

// export default ThemeToggle;
