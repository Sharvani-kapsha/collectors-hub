import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          <span className="logo-icon">✦</span>
          Collector's Hub
        </Link>

        <nav className="nav-links">
          <Link
            to="/marketplace"
            className={location.pathname === "/marketplace" ? "active" : ""}
          >
            Marketplace
          </Link>

          <Link
            to="/community"
            className={location.pathname === "/community" ? "active" : ""}
          >
            Community
          </Link>

          <Link
            to="/collection"
            className={location.pathname === "/collection" ? "active" : ""}
          >
            My Collection
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;