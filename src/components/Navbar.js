import React from "react";
import { Link } from "react-router-dom";
import { useFavourite } from "../context/FavouriteContext";
import "./Navbar.css";

function Navbar() {
  const { favourites } = useFavourite();

  return (
    <nav className="navbar">
      <div className="navbar-brand">🎓 Student Manager</div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">All Students</Link>
        <Link to="/favourites" className="nav-link">
          ⭐ Favourites
          {favourites.length > 0 && (
            <span className="badge">{favourites.length}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
