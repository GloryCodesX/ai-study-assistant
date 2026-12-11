
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link to="/" className="brand-name">
          Aivora
        </Link>
        <p>Your AI-powered study companion.</p>

         <p>
            A smarter way to organize your learning
            and make studying more effective.
          </p>
      </div>

      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <p className="footer-copyright">
        © {new Date().getFullYear()} Aivora. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
