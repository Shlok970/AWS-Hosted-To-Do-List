/**
 * TaskForm.js — Reusable Task Form Component
 *
 * Used for BOTH adding new tasks AND editing existing ones.
 * The form adapts based on the props it receives:
 * - No initialData → "Add Task" mode (empty fields, resets after submit)
 * - With initialData → "Edit Task" mode (pre-filled fields)
 *
 * Props:
 *   onSubmit     - Function called with the form data when submitted
 *   initialData  - Optional task object to pre-fill for editing
 *   buttonText   - Text for the submit button (e.g., "Add Task" or "Update Task")
 */

import React, { useState, useEffect } from 'react';
import './TaskForm.css';

const TaskForm = ({ onSubmit, initialData = null, buttonText = 'Add Task' }) => {
  // --- Form Field State ---
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  /**
   * When initialData changes (e.g., user clicks Edit on a different task),
   * update the form fields to reflect the selected task's data.
   */
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      // Format the date for the date input (requires YYYY-MM-DD format)
      setDueDate(
        initialData.dueDate
          ? new Date(initialData.dueDate).toISOString().split('T')[0]
          : ''
      );
    } else {
      // Clear form when switching back to add mode
      setTitle('');
      setDescription('');
      setDueDate('');
    }
  }, [initialData]);

  /**
   * Handle form submission
   * Prevents default browser form behavior, validates, and calls onSubmit
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    // Basic validation — title is required
    if (!title.trim()) return;

    // Build the task data object
    const taskData = {
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate || null, // Send null if no date selected
    };

    // Call the parent's submit handler
    onSubmit(taskData);

    // Reset form fields only when adding (not editing)
    if (!initialData) {
      setTitle('');
      setDescription('');
      setDueDate('');
    }
  };

  return (
    <form className="task-form" id="task-form" onSubmit={handleSubmit}>
      {/* === Title Input (Required) === */}
      <div className="task-form-group">
        <label htmlFor="task-title-input" className="task-form-label">
          Title *
        </label>
        <input
          type="text"
          id="task-title-input"
          className="task-form-input"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      {/* === Description Textarea (Optional) === */}
      <div className="task-form-group">
        <label htmlFor="task-description-input" className="task-form-label">
          Description
        </label>
        <textarea
          id="task-description-input"
          className="task-form-textarea"
          placeholder="Enter task description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
        />
      </div>

      {/* === Due Date Input (Optional) === */}
      <div className="task-form-group">
        <label htmlFor="task-duedate-input" className="task-form-label">
          Due Date
        </label>
        <input
          type="date"
          id="task-duedate-input"
          className="task-form-input"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      {/* === Submit Button === */}
      <button type="submit" className="task-form-submit" id="task-form-submit-btn">
        {buttonText}
      </button>
    </form>
  );
};

export default TaskForm;
