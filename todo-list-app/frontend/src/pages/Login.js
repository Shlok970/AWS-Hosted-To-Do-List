/**
 * Login.js — Login Page
 *
 * Allows existing users to sign in with email and password.
 * On successful login, redirects to the dashboard.
 *
 * Features:
 * - Email and password form inputs
 * - Error message display for failed logins
 * - Link to the registration page for new users
 * - Uses AuthContext's login function
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  // --- Form State ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');       // Error message to display
  const [loading, setLoading] = useState(false); // Prevent double-submit

  // Auth context and navigation
  const { login } = useAuth();
  const navigate = useNavigate();

  /**
   * Handle form submission
   * Calls the login function from AuthContext and handles errors
   */
  const handleSubmit = async (e) => {
    e.preventDefault();  // Prevent page reload
    setError('');        // Clear any previous errors

    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      // Call the login function (makes API request)
      await login(email, password);
      // On success, redirect to the dashboard
      navigate('/dashboard');
    } catch (err) {
      // Show error message from the API, or a generic one
      setError(
        err.response?.data?.message || 'Login failed. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page" id="login-page">
      <div className="login-card" id="login-card">
        {/* === Page Title === */}
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Sign in to your account</p>

        {/* === Error Message (shown when login fails) === */}
        {error && (
          <div className="login-error" id="login-error">
            {error}
          </div>
        )}

        {/* === Login Form === */}
        <form onSubmit={handleSubmit} id="login-form">
          {/* Email Input */}
          <div className="login-form-group">
            <label htmlFor="login-email" className="login-label">
              Email
            </label>
            <input
              type="email"
              id="login-email"
              className="login-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="login-form-group">
            <label htmlFor="login-password" className="login-label">
              Password
            </label>
            <input
              type="password"
              id="login-password"
              className="login-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="login-submit"
            id="login-submit-btn"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        {/* === Link to Register Page === */}
        <p className="login-footer">
          Don't have an account?{' '}
          <Link to="/register" className="login-footer-link" id="login-register-link">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
