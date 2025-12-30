import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../CSS/Header.css";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header__logo">
        <h3 onClick={() => navigate("/")} style={{cursor: "pointer"} }>Event Horizon</h3>
      </div>

      <nav className="header__nav">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/events" className="nav-link">
          Events
        </NavLink>
        <NavLink to="/categories" className="nav-link">
          Categories
        </NavLink>
      </nav>

      <div className="header__actions">
        <NavLink to="/login" className="auth-link">
          Login
        </NavLink>

        <NavLink to="/register" className="auth-link auth-link--primary">
          Register
        </NavLink>

        <button
          className="create-btn"
          onClick={() => navigate("/register")}
        > <i class="fa-solid fa-plus"></i>&nbsp;
          Create Event
        </button>
      </div>
    </header>
  );
};

export default Header;
