import { useEffect, useState } from "react";
import { LOGO_URL } from "../../lib/media";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <NavLink
        to="/home"
        className="navbar-logo"
        onClick={closeMenu}
      >
        <img src={LOGO_URL} alt="PhotoStreets" />
      </NavLink>

      <div className={`navbar-links ${menuOpen ? "mobile-open" : ""}`}>
        <NavLink to="/home" onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/projects" onClick={closeMenu}>
          Projects
        </NavLink>

        <NavLink to="/moodboard" onClick={closeMenu}>
          Moodboard
        </NavLink>

        <NavLink to="/approvals" onClick={closeMenu}>
          Approvals
        </NavLink>

        <NavLink to="/deliverables" onClick={closeMenu}>
          Deliverables
        </NavLink>

        <NavLink to="/messages" onClick={closeMenu}>
          Messages
        </NavLink>

        <NavLink to="/invoices" onClick={closeMenu}>
          Invoices
        </NavLink>

        <NavLink to="/profile" onClick={closeMenu}>
          Profile
        </NavLink>
      </div>

      <div className="navbar-user">
        <NavLink
          to="/notifications"
          className="notification"
          aria-label="Notifications"
          onClick={closeMenu}
        >
          🔔
        </NavLink>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
