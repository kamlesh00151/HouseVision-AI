import { FaHome } from "react-icons/fa";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-3 rounded-xl text-white">
            <FaHome size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white transition-colors">
              HouseVision AI
            </h1>

           <p className="text-xs text-gray-500 dark:text-gray-300">
              Smart Property Price Prediction
            </p>
          </div>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex gap-10 text-gray-700 dark:text-gray-200 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">Features</li>
          <li className="hover:text-blue-600 cursor-pointer">About</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>

        {/* Right Side */}
<div className="flex items-center gap-4">

  {/* Dark Mode Button */}
  <button
  onClick={() => setDarkMode(!darkMode)}
  className="bg-slate-200 dark:bg-slate-700 p-3 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-12"
>
  {darkMode ? (
    <FaSun className="text-yellow-400 text-xl" />
  ) : (
    <FaMoon className="text-slate-700 text-xl" />
  )}
</button>

  {/* Predict Button */}
  <button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 text-white px-6 py-3 rounded-xl font-semibold shadow-lg">
    Predict Now
  </button>

</div>

      </div>
    </nav>
  );
}

export default Navbar;