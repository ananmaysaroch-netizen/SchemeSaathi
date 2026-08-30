import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* =========================
            BRAND
        ========================== */}

        <a
          href="#"
          className="navbar-brand"
          onClick={closeMenu}
        >
          <div className="brand-icon">
            🌿
          </div>

          <div className="brand-text">
            <span className="brand-name">
              SchemeSaathi
            </span>

            <span className="brand-tagline">
              Find Schemes Made for You
            </span>
          </div>
        </a>

        {/* =========================
            DESKTOP NAVIGATION
        ========================== */}

        <div className="navbar-links">
          <a
            href="#"
            className="nav-link active"
            onClick={closeMenu}
          >
            Home
          </a>

          <a
            href="#how-it-works"
            className="nav-link"
            onClick={closeMenu}
          >
            How It Works
          </a>

          <a
            href="#schemes"
            className="nav-link"
            onClick={closeMenu}
          >
            Schemes
          </a>

          <a
            href="#about"
            className="nav-link"
            onClick={closeMenu}
          >
            About Us
          </a>

          <a
            href="#help"
            className="nav-link"
            onClick={closeMenu}
          >
            Help
          </a>
        </div>

        {/* =========================
            DESKTOP ACTIONS
        ========================== */}

        <div className="navbar-actions">

          <button
            type="button"
            className="language-button"
          >
            🌐 English
            <span>⌄</span>
          </button>

          <button
            type="button"
            className="signin-button"
          >
            ♙
            <span>Sign In</span>
          </button>

        </div>

        {/* =========================
            MOBILE MENU BUTTON
        ========================== */}

        <button
          type="button"
          className={`mobile-menu-button ${
            menuOpen ? "open" : ""
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

      {/* =========================
          MOBILE NAVIGATION
      ========================== */}

      <div
        className={`mobile-menu ${
          menuOpen ? "mobile-menu-open" : ""
        }`}
      >

        <a
          href="#"
          className="mobile-nav-link active"
          onClick={closeMenu}
        >
          Home
        </a>

        <a
          href="#how-it-works"
          className="mobile-nav-link"
          onClick={closeMenu}
        >
          How It Works
        </a>

        <a
          href="#schemes"
          className="mobile-nav-link"
          onClick={closeMenu}
        >
          Schemes
        </a>

        <a
          href="#about"
          className="mobile-nav-link"
          onClick={closeMenu}
        >
          About Us
        </a>

        <a
          href="#help"
          className="mobile-nav-link"
          onClick={closeMenu}
        >
          Help
        </a>

        <div className="mobile-menu-actions">

          <button
            type="button"
            className="mobile-language-button"
          >
            🌐 English
            <span>⌄</span>
          </button>

          <button
            type="button"
            className="mobile-signin-button"
          >
            ♙ Sign In
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;