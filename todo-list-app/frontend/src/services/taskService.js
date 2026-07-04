/**
 * taskService.js — Task CRUD API Calls
 *
 * Contains all functions for managing tasks (Create, Read, Update, Delete).
 * Uses the pre-configured axios instance from api.js,
 * which automatically attaches the JWT token to every request.
 */

import api from './api';

/**
 * Get all tasks with optional search and filter
 * @param {string} search - Optional search term to filter tasks by title
 * @param {string} status - Optional status filter ("Pending", "Completed", or empty for all)
 * @returns {Array} Array of task objects
 */
export const getTasks = async (search = '', status = '') => {
  // Build query parameters object
  const params = {};
  if (search) params.search = search;    // Only include if not empty
  if (status) params.status = status;    // Only include if not empty

  // GET request to /tasks with query params (e.g., /tasks?search=homework&status=Pending)
  const response = await api.get('/tasks', { params });
  return response.data;
};

/**
 * Create a new task
 * @param {object} taskData - { title, description, dueDate }
 * @returns {object} The newly created task object
 */
export const createTask = async (taskData) => {
  const response = await api.post('/tasks', taskData);
  return response.data;
};

/**
 * Update an existing task
 * @param {string} id       - The task ID to update
 * @param {object} taskData - Updated fields { title, description, dueDate }
 * @returns {object} The updated task object
 */
export const updateTask = async (id, taskData) => {
  const response = await api.put(`/tasks/${id}`, taskData);
  return response.data;
};

/**
 * Delete a task
 * @param {string} id - The task ID to delete
 * @returns {object} Deletion confirmation
 */
export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};

/**
 * Mark a task as completed
 * @param {string} id - The task ID to mark complete
 * @returns {object} The updated task object with status "Completed"
 */
export const completeTask = async (id) => {
  const response = await api.patch(`/tasks/${id}/complete`);
  return response.data;
};
