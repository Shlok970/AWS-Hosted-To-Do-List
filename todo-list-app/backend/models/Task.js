// =============================================
// TASK MODEL — Defines the Task schema for MongoDB
// =============================================

const mongoose = require('mongoose');

/**
 * Task Schema
 * -----------
 * Each document in the "tasks" collection will have these fields:
 *
 *  - title       : Short name for the task (required).
 *  - description : Optional longer details about the task.
 *  - dueDate     : Optional deadline for the task.
 *  - status      : Either 'Pending' or 'Completed' (defaults to 'Pending').
 *  - userId      : Reference to the User who owns this task (required).
 *                  This creates a relationship between tasks and users.
 *  - createdAt   : Timestamp for when the task was created.
 */
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'],
  },
  description: {
    type: String,
  },
  dueDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['Pending', 'Completed'], // Only these two values are allowed
    default: 'Pending',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId, // Stores the _id of a User document
    ref: 'User',                          // Tells Mongoose this references the User model
    required: true,
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium',
  },
  category: {
    type: String,
    default: 'General',
  },
  completedAt: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Create and export the model
module.exports = mongoose.model('Task', taskSchema);
