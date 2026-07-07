// =============================================
// TASK CONTROLLER — CRUD operations for tasks
// =============================================

const { validationResult } = require('express-validator');
const Task = require('../models/Task');

// -------------------------------------------------
// GET /api/tasks — Get all tasks for the logged-in user
// -------------------------------------------------
/**
 * getTasks
 * --------
 * Fetches all tasks that belong to the authenticated user.
 *
 * Supports optional query parameters:
 *  - ?search=keyword  → Searches task titles (case-insensitive).
 *  - ?status=Pending  → Filters by status ('Pending' or 'Completed').
 *
 * Results are sorted by createdAt in descending order (newest first).
 */
const getTasks = async (req, res) => {
  try {
    // Start building the query filter — always filter by the logged-in user
    const filter = { userId: req.user.id };

    // If a "search" query param is provided, add a regex filter on the title
    if (req.query.search) {
      filter.title = {
        $regex: req.query.search, // Match the search term anywhere in the title
        $options: 'i',            // 'i' = case-insensitive
      };
    }

    // If a "status" query param is provided, filter by that status
    if (req.query.status) {
      filter.status = req.query.status;
    }

    // Execute the query: find matching tasks, sort newest first
    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    console.error('Get Tasks Error:', error.message);
    res.status(500).json({ message: 'Server error while fetching tasks' });
  }
};

// -------------------------------------------------
// POST /api/tasks — Create a new task
// -------------------------------------------------
/**
 * createTask
 * ----------
 * Creates a new task for the authenticated user.
 * The title field is required (validated with express-validator).
 */
const createTask = async (req, res) => {
  try {
    // Check for validation errors (e.g., missing title)
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Destructure the fields from the request body
    const { title, description, dueDate, status, priority, category } = req.body;

    // Create the task — attach the userId from the authenticated user
    const task = await Task.create({
      title,
      description,
      dueDate,
      status,
      priority,
      category,
      userId: req.user.id, // This comes from authMiddleware
    });

    // Return the created task with 201 (Created) status
    res.status(201).json(task);
  } catch (error) {
    console.error('Create Task Error:', error.message);
    res.status(500).json({ message: 'Server error while creating task' });
  }
};

// -------------------------------------------------
// PUT /api/tasks/:id — Update an existing task
// -------------------------------------------------
/**
 * updateTask
 * ----------
 * Finds a task by its ID AND the logged-in user's ID (to ensure ownership).
 * Updates it with whatever fields are sent in the request body.
 * Returns 404 if the task doesn't exist or doesn't belong to the user.
 */
const updateTask = async (req, res) => {
  try {
    // Find the task — must match both the task ID and the user's ID
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id }, // Filter: task ID + owner
      req.body,                                      // Fields to update
      { new: true, runValidators: true }             // Return updated doc, run schema validators
    );

    // If no task was found, it either doesn't exist or doesn't belong to this user
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    console.error('Update Task Error:', error.message);
    res.status(500).json({ message: 'Server error while updating task' });
  }
};

// -------------------------------------------------
// DELETE /api/tasks/:id — Delete a task
// -------------------------------------------------
/**
 * deleteTask
 * ----------
 * Finds a task by its ID AND the logged-in user's ID, then deletes it.
 * Returns 404 if the task doesn't exist or doesn't belong to the user.
 */
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete Task Error:', error.message);
    res.status(500).json({ message: 'Server error while deleting task' });
  }
};

// -------------------------------------------------
// PATCH /api/tasks/:id/complete — Mark a task as completed
// -------------------------------------------------
/**
 * completeTask
 * ------------
 * Finds a task by its ID AND the logged-in user's ID,
 * then sets its status to 'Completed'.
 */
const completeTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { status: 'Completed', completedAt: Date.now() },
      { new: true } // Return the updated document
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    console.error('Complete Task Error:', error.message);
    res.status(500).json({ message: 'Server error while completing task' });
  }
};

// Export all five controller functions
module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  completeTask,
};
