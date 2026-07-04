/**
 * authService.js — Authentication API Calls
 *
 * Contains functions for user login and registration.
 * Uses the pre-configured axios instance from api.js,
 * which automatically handles the base URL and auth headers.
 */

import api from './api';

/**
 * Login an existing user
 * @param {string} email    - User's email address
 * @param {string} password - User's password
 * @returns {object} Response data containing token and user info
 */
export const login = async (email, password) => {
  // POST request to /auth/login endpoint
  const response = await api.post('/auth/login', { email, password });
  return response.data; // { token, user } from the backend
};

/**
 * Register a new user
 * @param {string} name     - User's full name
 * @param {string} email    - User's email address
 * @param {string} password - User's chosen password
 * @returns {object} Response data containing token and user info
 */
export const register = async (name, email, password) => {
  // POST request to /auth/register endpoint
  const response = await api.post('/auth/register', { name, email, password });
  return response.data; // { token, user } from the backend
};
