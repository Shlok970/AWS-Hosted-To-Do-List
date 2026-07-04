/**
 * Home.js — Landing Page
 *
 * The first page visitors see. Contains:
 * 1. A hero section with a big heading, subtext, and CTA buttons
 * 2. A features section with three cards highlighting app benefits
 *
 * This page is shown at the "/" route for non-authenticated users.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  // Check if user is logged in (to adjust CTA buttons)
  const { user } = useAuth();

  return (
    <div className="home-page" id="home-page">
      {/* ==================== */}
      {/* === Hero Section === */}
      {/* ==================== */}
      <section className="hero-section" id="hero-section">
        <h1 className="hero-title">Organize Your Tasks</h1>
        <p className="hero-subtitle">
          A simple, powerful to-do list app to help you stay productive
          and never miss a deadline. Manage your tasks from anywhere.
        </p>

        {/* CTA Buttons */}
        <div className="hero-buttons">
          {user ? (
            /* If logged in, show Dashboard button */
            <Link to="/dashboard" className="hero-btn hero-btn-primary" id="hero-cta-dashboard">
              Go to Dashboard
            </Link>
          ) : (
            /* If logged out, show Get Started + Login buttons */
            <>
              <Link to="/register" className="hero-btn hero-btn-primary" id="hero-cta-register">
                Get Started
              </Link>
              <Link to="/login" className="hero-btn hero-btn-secondary" id="hero-cta-login">
                Login
              </Link>
            </>
          )}
        </div>
      </section>

      {/* ========================= */}
      {/* === Features Section === */}
      {/* ========================= */}
      <section className="features-section" id="features-section">
        <h2 className="features-heading">Why Choose TodoApp?</h2>

        <div className="features-grid">
          {/* Feature Card 1: Task Management */}
          <div className="feature-card" id="feature-card-1">
            <span className="feature-icon">📋</span>
            <h3 className="feature-title">Task Management</h3>
            <p className="feature-description">
              Create, edit, and organize your tasks with ease.
              Set due dates and track your progress effortlessly.
            </p>
          </div>

          {/* Feature Card 2: Security */}
          <div className="feature-card" id="feature-card-2">
            <span className="feature-icon">🔒</span>
            <h3 className="feature-title">Secure & Private</h3>
            <p className="feature-description">
              Your data is protected with industry-standard encryption.
              Only you can see your tasks.
            </p>
          </div>

          {/* Feature Card 3: Cloud Access */}
          <div className="feature-card" id="feature-card-3">
            <span className="feature-icon">☁️</span>
            <h3 className="feature-title">Access Anywhere</h3>
            <p className="feature-description">
              Cloud-based storage means your tasks are available
              on any device, anytime, anywhere.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
