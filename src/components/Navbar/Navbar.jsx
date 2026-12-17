import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 950) setMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`} aria-label="Client portal navigation">
      <NavLink
        to="/home"
        className="navbar-logo"
        onClick={closeMenu}
      >
        <img src="/logo/photostreets.png" alt="PhotoStreets" />
      </NavLink>

      <div className={`navbar-links ${menuOpen ? "mobile-open" : ""}`} id="client-navigation-links">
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
          aria-expanded={menuOpen}
          aria-controls="client-navigation-links"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
