/**
 * AuthContext.js — Authentication State Management
 *
 * This file uses React Context to provide authentication state
 * (user info, token, login/register/logout functions) to the entire app.
 *
 * How it works:
 * 1. AuthProvider wraps the app and holds the auth state
 * 2. Any component can call useAuth() to access user, token, and auth functions
 * 3. On app load, it checks localStorage for an existing token to restore the session
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';

// Create the context object — this is what components will consume
const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * 
 * Wraps the entire app to provide authentication state and functions.
 * Place this high in the component tree (in App.js) so all pages can access auth.
 */
export const AuthProvider = ({ children }) => {
  // --- State ---
  const [user, setUser] = useState(null);     // Current logged-in user object
  const [token, setToken] = useState(null);   // JWT token string
  const [loading, setLoading] = useState(true); // True while checking saved session

  /**
   * On mount: Check if there's a saved token in localStorage.
   * If found, restore the user session so they don't have to login again.
   */
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (savedToken && savedUser) {
      try {
        // Parse the saved user JSON and restore session
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch (err) {
        // If parsing fails (corrupted data), clear everything
        console.error('Failed to parse saved user data:', err);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }

    // Done checking — stop showing loading state
    setLoading(false);
  }, []); // Empty dependency array = run only once on mount

  /**
   * Login Function
   * Calls the API to authenticate the user, then saves the session.
   * @param {string} email    - User's email
   * @param {string} password - User's password
   */
  const login = async (email, password) => {
    // Call the login API endpoint
    const data = await authService.login(email, password);

    // Save token and user to localStorage for persistence across page refreshes
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    // Update React state so the UI re-renders with logged-in state
    setToken(data.token);
    setUser(data.user);
  };

  /**
   * Register Function
   * Creates a new user account and logs them in automatically.
   * @param {string} name     - User's full name
   * @param {string} email    - User's email
   * @param {string} password - User's chosen password
   */
  const register = async (name, email, password) => {
    // Call the register API endpoint
    const data = await authService.register(name, email, password);

    // Save session data
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    // Update React state
    setToken(data.token);
    setUser(data.user);
  };

  /**
   * Logout Function
   * Clears all saved session data and resets state.
   */
  const logout = () => {
    // Remove from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // Reset React state — triggers UI to show logged-out view
    setToken(null);
    setUser(null);
  };

  // The value object that all consuming components will have access to
  const value = {
    user,      // Current user object (or null)
    token,     // JWT token string (or null)
    login,     // Login function
    register,  // Register function
    logout,    // Logout function
    loading,   // Whether we're still checking for saved session
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * useAuth Custom Hook
 * 
 * A shortcut for components to access the auth context.
 * Instead of writing useContext(AuthContext), just use useAuth().
 * 
 * Usage: const { user, login, logout } = useAuth();
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
