import { useState } from "react";
import CategoryPage from "./pages/CategoryPage";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      {/* Toggle Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 bg-gray-200 dark:bg-gray-800 text-black dark:text-white px-4 py-2 rounded z-50"
      >
        Toggle Dark Mode
      </button>

      {/* Page wrapper with background */}
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        <CategoryPage darkMode={darkMode} />
      </div>
    </div>
  );
}

export default App;
