
import { Link, NavLink } from "react-router-dom";

export default function PublicNavbar() {
  return (
    <header className="public-header">
      <nav className="public-nav">
        <Link to="/" className="public-brand">
         <img src="logo3.png" alt="Aivora" className="hero__avatar-img" />
          <span>Aivora</span>
        </Link>

        <div className="public-nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/services">
            Services
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>
        </div>

        <div className="public-nav-actions">
          <Link to="/login" className="login-link">
            Log in
          </Link>

          <Link to="/register" className="primary-button">
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}
