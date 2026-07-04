// =============================================
// TASK ROUTES — CRUD endpoints for tasks
// =============================================

const express = require('express');
const { body } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  completeTask,
} = require('../controllers/taskController');

// Create a new Express router
const router = express.Router();

// -------------------------------------------------
// Apply authMiddleware to ALL routes in this file.
// This means every task route requires a valid JWT token.
// -------------------------------------------------
router.use(authMiddleware);

// -------------------------------------------------
// GET /api/tasks — Fetch all tasks for the logged-in user
// Supports query params: ?search=keyword&status=Pending
// -------------------------------------------------
router.get('/', getTasks);

// -------------------------------------------------
// POST /api/tasks — Create a new task
// Validates that 'title' is not empty before creating.
// -------------------------------------------------
router.post(
  '/',
  [
    body('title', 'Task title is required').notEmpty(),
  ],
  createTask
);

// -------------------------------------------------
// PUT /api/tasks/:id — Update an existing task by ID
// -------------------------------------------------
router.put('/:id', updateTask);

// -------------------------------------------------
// DELETE /api/tasks/:id — Delete a task by ID
// -------------------------------------------------
router.delete('/:id', deleteTask);

// -------------------------------------------------
// PATCH /api/tasks/:id/complete — Mark a task as completed
// -------------------------------------------------
router.patch('/:id/complete', completeTask);

module.exports = router;
