import { useState } from "react";


export default function ThemeSwitcher(){
  const [isDarkMode, setIsDarkMode] = useState(false);
const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <div
      style={{
        backgroundColor: isDarkMode ? "#121212" : "#f5f5f5",
        color: isDarkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
        transition: "all 0.3s ease",
        padding: "20px",
        textAlign: "center"
      }}
    >
      <h1>TechInnovate Solutions</h1>

      <p>
        {isDarkMode
          ? "Dark Mode is Active 🌙"
          : "Light Mode is Active ☀️"}
      </p>

      {/* Button */}
      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: isDarkMode ? "#ffffff" : "#000000",
          color: isDarkMode ? "#000000" : "#ffffff"
        }}
      >
        Switch to {isDarkMode ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}
