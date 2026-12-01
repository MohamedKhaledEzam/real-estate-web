import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout, favorites } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">EH</span>
          <span>EstateHub</span>
        </Link>

        <button
          className="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/properties" onClick={() => setOpen(false)}>Properties</NavLink>
          <NavLink to="/favorites" onClick={() => setOpen(false)}>
            Favorites {favorites.length > 0 && <span className="nav-count">{favorites.length}</span>}
          </NavLink>
          {user?.role === "admin" && (
            <NavLink to="/admin" onClick={() => setOpen(false)}>Dashboard</NavLink>
          )}
          {user ? (
            <>
              <span className="nav-user">Hi, {user.name}</span>
              <button className="btn btn-ghost btn-small" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={() => setOpen(false)}>Login</NavLink>
              <Link className="btn btn-primary btn-small" to="/register" onClick={() => setOpen(false)}>
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
