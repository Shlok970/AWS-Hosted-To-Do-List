/**
 * Navbar.js — Navigation Bar Component
 *
 * Displays at the top of every page. Shows:
 * - App logo/name on the left
 * - Login/Register links when logged out
 * - Dashboard link and Logout button when logged in
 * - Responsive hamburger menu on mobile screens
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  // Get auth state and functions from context
  const { user, logout } = useAuth();

  // Controls whether the mobile menu is open or closed
  const [menuOpen, setMenuOpen] = useState(false);

  // Used to redirect after logout
  const navigate = useNavigate();

  /**
   * Handle logout: clear session and redirect to home page
   */
  const handleLogout = () => {
    logout();
    setMenuOpen(false);  // Close mobile menu
    navigate('/');        // Redirect to home
  };

  /**
   * Toggle the mobile hamburger menu
   */
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  /**
   * Close mobile menu when a link is clicked
   */
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-container">
        {/* === App Logo / Brand Name === */}
        <Link to="/" className="navbar-brand" id="navbar-brand" onClick={closeMenu}>
          ✅ TodoApp
        </Link>

        {/* === Hamburger Button (visible only on mobile) === */}
        <button
          className={`navbar-hamburger ${menuOpen ? 'active' : ''}`}
          id="navbar-hamburger"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* === Navigation Links === */}
        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {user ? (
            /* --- Logged In: Show Dashboard + Logout --- */
            <>
              <Link
                to="/dashboard"
                className="navbar-link"
                id="navbar-dashboard-link"
                onClick={closeMenu}
              >
                Dashboard
              </Link>
              <button
                className="navbar-logout-btn"
                id="navbar-logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            /* --- Logged Out: Show Login + Register --- */
            <>
              <Link
                to="/login"
                className="navbar-link"
                id="navbar-login-link"
                onClick={closeMenu}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="navbar-link navbar-link-register"
                id="navbar-register-link"
                onClick={closeMenu}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
