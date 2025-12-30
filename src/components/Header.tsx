import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Calendar, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Events" },
    { path: "/about", label: "About" },
  ];

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <GraduationCap />
          </div>
          <div className="logo-text">
            <span className="logo-title">CampusHub</span>
            <span className="logo-subtitle">Event Management</span>
          </div>
        </Link>

        <nav className="nav">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-right">
          <div className="semester-badge">
            <Calendar style={{ width: "1rem", height: "1rem" }} />
            <span>Spring 2025</span>
          </div>
        </div>

        <button
          className="btn btn-ghost btn-icon mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X style={{ width: "1.25rem", height: "1.25rem" }} /> : <Menu style={{ width: "1.25rem", height: "1.25rem" }} />}
        </button>
      </div>

      <div className={`mobile-nav ${mobileMenuOpen ? "open" : ""}`}>
        <div className="container mobile-nav-content">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`mobile-nav-link ${location.pathname === link.path ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
