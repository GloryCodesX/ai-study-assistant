import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import"./Sidebar.css";
import { Upload, LayoutDashboard, Summary, PlayingCardsFan} from 'lucide-react';


function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  }

  return (
    <div>
    <aside className="sidebar">
      <div className="sidebar-header">
        <img src="logo3.png" alt="Aivora" className="sidebar-image-logo" />

      <div className="logo">
        Aivora
      </div>
      <button className="toggle-btn" onClick={toggleSidebar}>☰</button>
      </div>

      <nav className="sidebar-nav">

        <Link to="/dashboard">
        <LayoutDashboard className="Dashboard-icon" />
          Dashboard
        </Link>

        <Link to="/upload">
          <Upload className="Upload-icon" />
          Upload PDF
        </Link>

        <Link to="/summaries">
          <Summary className="Summary-icon" />
           Summaries
        </Link>

        <Link to="/flashcards">
         <PlayingCardsFan className="PlayingCardsFan-icon" />
          Flashcards
        </Link>

      </nav>

    </aside>
    <main className=""></main>
    </div>
    
  );
}

export default Sidebar;


