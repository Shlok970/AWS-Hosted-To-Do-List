/**
 * Register.js — Registration Page
 *
 * Allows new users to create an account.
 * Includes client-side validation for password matching and minimum length.
 * On successful registration, automatically logs in and redirects to dashboard.
 *
 * Features:
 * - Name, email, password, and confirm password fields
 * - Client-side validation (passwords match, minimum 6 characters)
 * - Error message display
 * - Link to login page for existing users
 * - Uses AuthContext's register function
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Register.css';

const Register = () => {
  // --- Form State ---
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');        // Error message to display
  const [loading, setLoading] = useState(false);  // Prevent double-submit

  // Auth context and navigation
  const { register } = useAuth();
  const navigate = useNavigate();

  /**
   * Handle form submission
   * Validates inputs, calls register function, handles errors
   */
  const handleSubmit = async (e) => {
    e.preventDefault();  // Prevent page reload
    setError('');        // Clear previous errors

    // --- Client-Side Validation ---

    // Check all fields are filled
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    // Check password length (minimum 6 characters)
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    // Check passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      // Call the register function (makes API request)
      await register(name, email, password);
      // On success, redirect to the dashboard
      navigate('/dashboard');
    } catch (err) {
      // Show error message from the API, or a generic one
      setError(
        err.response?.data?.message || 'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page" id="register-page">
      <div className="register-card" id="register-card">
        {/* === Page Title === */}
        <h2 className="register-title">Create Account</h2>
        <p className="register-subtitle">Sign up to get started</p>

        {/* === Error Message === */}
        {error && (
          <div className="register-error" id="register-error">
            {error}
          </div>
        )}

        {/* === Registration Form === */}
        <form onSubmit={handleSubmit} id="register-form">
          {/* Name Input */}
          <div className="register-form-group">
            <label htmlFor="register-name" className="register-label">
              Full Name
            </label>
            <input
              type="text"
              id="register-name"
              className="register-input"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email Input */}
          <div className="register-form-group">
            <label htmlFor="register-email" className="register-label">
              Email
            </label>
            <input
              type="email"
              id="register-email"
              className="register-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password Input */}
          <div className="register-form-group">
            <label htmlFor="register-password" className="register-label">
              Password
            </label>
            <input
              type="password"
              id="register-password"
              className="register-input"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
            />
          </div>

          {/* Confirm Password Input */}
          <div className="register-form-group">
            <label htmlFor="register-confirm-password" className="register-label">
              Confirm Password
            </label>
            <input
              type="password"
              id="register-confirm-password"
              className="register-input"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="register-submit"
            id="register-submit-btn"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        {/* === Link to Login Page === */}
        <p className="register-footer">
          Already have an account?{' '}
          <Link to="/login" className="register-footer-link" id="register-login-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
