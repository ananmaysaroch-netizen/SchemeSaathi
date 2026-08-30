import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        <a href="#" className="navbar-brand">
          <div className="brand-icon">
            🌿
          </div>

          <div className="brand-text">
            <span className="brand-name">SchemeSaathi</span>
            <span className="brand-tagline">
              Find Schemes Made for You
            </span>
          </div>
        </a>

        <div className="navbar-links">
          <a href="#" className="nav-link active">
            Home
          </a>

          <a href="#how-it-works" className="nav-link">
            How It Works
          </a>

          <a href="#schemes" className="nav-link">
            Schemes
          </a>

          <a href="#about" className="nav-link">
            About Us
          </a>

          <a href="#help" className="nav-link">
            Help
          </a>
        </div>

        <div className="navbar-actions">
          <button type="button" className="language-button">
            🌐 English
            <span>⌄</span>
          </button>

          <button type="button" className="signin-button">
            ♙
            <span>Sign In</span>
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;