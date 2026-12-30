import React, { useEffect, useState } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isAdminPage = location.pathname.startsWith("/admin");
  const isSupplierPage = location.pathname.startsWith("/supplier");
  const isStaffPage = isAdminPage || isSupplierPage;

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("plantoraUser");

    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return null;
      }
    }

    return null;
  });

  useEffect(() => {
    const checkUser = () => {
      const savedUser = localStorage.getItem("plantoraUser");

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    window.addEventListener("plantoraLogin", checkUser);
    window.addEventListener("storage", checkUser);

    return () => {
      window.removeEventListener("plantoraLogin", checkUser);
      window.removeEventListener("storage", checkUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("plantoraUser");
    localStorage.removeItem("plantoraOrder");

    setUser(null);

    window.dispatchEvent(new Event("plantoraLogout"));

    navigate("/");
  };

  const role = (user?.role || "").toLowerCase();

  return (
    <header className="plantora-header">

      {/* ================= MAIN HEADER ================= */}

      <div className="main-header">

        {/* LEFT SIDE */}

        <div className="header-left">

          {role === "admin" ? (

            <NavLink
              to="/admin"
              className="main-link"
            >
              ADMIN DASHBOARD
            </NavLink>

          ) : role === "supplier" ? (

            <NavLink
              to="/supplier"
              className="main-link"
            >
              SUPPLIER DASHBOARD
            </NavLink>

          ) : (

            <NavLink
              to="/"
              className="main-link"
            >
              HOME
            </NavLink>

          )}

          <NavLink
            to="/about"
            className="main-link"
          >
            ABOUT US
          </NavLink>

          <NavLink
            to="/contact"
            className="main-link"
          >
            CONTACT
          </NavLink>

        </div>


        {/* LOGO */}

        <Link
          to="/"
          className="plantora-logo"
        >

          <span className="logo-star">
            ✦
          </span>

          <div className="logo-name">
            PLANTORA
          </div>

          <div className="logo-tagline">
            GROW • LIVE • BLOOM
          </div>

        </Link>


        {/* RIGHT SIDE */}

        <div className="header-right">

          {/* CART */}

          <NavLink
            to="/cart"
            className="cart-link"
          >
            🛒 CART
          </NavLink>


          {/* USER NAME */}

          {user && (
            <span className="user-name-nav">
              {user.name || "User"}
            </span>
          )}


          {/* LOGIN */}

          {!user ? (

            <NavLink
              to="/login"
              className="login-nav"
            >
              LOGIN
            </NavLink>

          ) : (

            <button
              className="logout-nav-btn"
              onClick={handleLogout}
            >
              LOGOUT
            </button>

          )}


          {/* PROFILE */}

          <NavLink
            to="/profile"
            className="profile-nav"
          >

            <span className="profile-icon">
              ♡
            </span>

            <span className="profile-text">
              MY PROFILE
            </span>

          </NavLink>

        </div>

      </div>


      {/* ================= CATEGORY BAR ================= */}

      {!isStaffPage && (

        <nav className="category-bar">

          <NavLink to="/products">
            ALL PRODUCTS
          </NavLink>

          <NavLink to="/plants">
            PLANTS
          </NavLink>

          <NavLink to="/seeds">
            SEEDS
          </NavLink>

          <NavLink to="/pots">
            POTS & PLANTERS
          </NavLink>

          <NavLink to="/soil">
            SOIL
          </NavLink>

          <NavLink to="/fertilizers">
            FERTILIZERS
          </NavLink>

          <NavLink to="/tools">
            TOOLS
          </NavLink>

          <NavLink to="/watering">
            WATERING
          </NavLink>

          <NavLink to="/pest-control">
            PEST CONTROL
          </NavLink>

          <NavLink to="/decor">
            GARDENING DECOR
          </NavLink>

        </nav>

      )}

    </header>
  );
}

export default Navbar;