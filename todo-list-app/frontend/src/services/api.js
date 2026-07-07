/**
 * api.js — Axios Instance Configuration
 *
 * Creates a pre-configured Axios instance that:
 * 1. Uses the API base URL from environment variables (or defaults to localhost)
 * 2. Automatically attaches the JWT auth token to every request
 *
 * All other service files (authService, taskService) import this instance
 * instead of using raw axios, so the token is always included.
 */

import axios from 'axios';

// Create an axios instance with the base URL from .env
// If REACT_APP_API_URL is not set, fall back to localhost
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://cloud-based-to-do-list.onrender.com/api',
});

/**
 * Request Interceptor
 * 
 * Runs before EVERY request sent through this axios instance.
 * It checks localStorage for a saved JWT token and attaches it
 * as a Bearer token in the Authorization header.
 */
api.interceptors.request.use(
  (config) => {
    // Retrieve the token from localStorage
    const token = localStorage.getItem('token');

    // If a token exists, add it to the request headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config; // Must return config for the request to proceed
  },
  (error) => {
    // If something goes wrong setting up the request, reject it
    return Promise.reject(error);
  }
);

export default api;
