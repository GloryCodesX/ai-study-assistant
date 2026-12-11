import { useEffect, useState } from "react";
import"./Navbar.css";
function Navbar() {
     const [sidebarOpen, setSidebarOpen] = useState(false);

    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("theme") === "dark";
    });

    useEffect(() => {
        document.documentElement.setAttribute(
            "data-theme",
            darkMode ? "dark" : "light"
        );

        localStorage.setItem( 
            "theme",
            darkMode ? "dark" : "light"
        );
    }, [darkMode]);

  return (
    <button className="theme-button" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>
        );
  }

export default Navbar;
       
