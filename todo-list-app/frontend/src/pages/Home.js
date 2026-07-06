import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-page" id="home-page">
      {/* ═══════════════════════════════════════ */}
      {/* ═══ Hero Section ═══ */}
      {/* ═══════════════════════════════════════ */}
      <section className="hero-section" id="hero-section">
        <div className="hero-badge">
          <span>NEW</span> Meet the all-new TaskFlow
        </div>
        <h1 className="hero-title">Organize your tasks,<br/>power your day.</h1>
        <p className="hero-subtitle">
          A simple, powerful to-do list app to help you stay productive, 
          manage projects, and reach your flow state.
        </p>

        {/* ═══ CTA Buttons ═══ */}
        <div className="hero-buttons">
          {user ? (
            <Link to="/dashboard" className="hero-btn hero-btn-primary" id="hero-cta-dashboard">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/register" className="hero-btn hero-btn-primary" id="hero-cta-register">
                Get Started Free
              </Link>
              <Link to="/login" className="hero-btn hero-btn-secondary" id="hero-cta-login">
                Log In
              </Link>
            </>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════ */}
      {/* ═══ Features Section ═══ */}
      {/* ═══════════════════════════════════════ */}
      <section className="features-section" id="features-section">
        <h2 className="features-heading">Why choose TaskFlow?</h2>

        <div className="features-grid">
          <div className="feature-card" id="feature-card-1">
            <div className="feature-icon-wrapper blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
            </div>
            <h3 className="feature-title">Smart Dashboard</h3>
            <p className="feature-description">
              Track your daily goals, current streaks, and categorize tasks to stay on top of your workload.
            </p>
          </div>

          <div className="feature-card" id="feature-card-2">
            <div className="feature-icon-wrapper amber">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="16"></line>
                <line x1="8" y1="12" x2="16" y2="12"></line>
              </svg>
            </div>
            <h3 className="feature-title">Capacity Management</h3>
            <p className="feature-description">
              Never overcommit again. TaskFlow helps you visualize your daily capacity when creating new tasks.
            </p>
          </div>

          <div className="feature-card" id="feature-card-3">
            <div className="feature-icon-wrapper green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                <polyline points="17 6 23 6 23 12"></polyline>
              </svg>
            </div>
            <h3 className="feature-title">Performance Trends</h3>
            <p className="feature-description">
              Monitor your completion velocity and prioritize effectively with detailed weekly and monthly insights.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
