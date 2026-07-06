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
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('');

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
      setPriority(initialData.priority || 'Medium');
      setCategory(initialData.category || '');
    } else {
      // Clear form when switching back to add mode
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('Medium');
      setCategory('');
    }
  }, [initialData]);

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation — title is required
    if (!title.trim()) return;

    // Build the task data object
    const taskData = {
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate || null,
      priority,
      category: category || null,
    };

    // Call the parent's submit handler
    onSubmit(taskData);

    // Reset form fields only when adding (not editing)
    if (!initialData) {
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('Medium');
      setCategory('');
    }
  };

  const priorities = ['Low', 'Medium', 'High'];

  return (
    <form className="task-form" id="task-form" onSubmit={handleSubmit}>
      {/* ═══ Task Title ═══ */}
      <div className="task-form-group">
        <label htmlFor="task-title-input" className="task-form-label">
          TASK TITLE
        </label>
        <input
          type="text"
          id="task-title-input"
          className="task-form-input"
          placeholder="e.g., Q3 Strategy Presentation"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      {/* ═══ Description ═══ */}
      <div className="task-form-group">
        <label htmlFor="task-description-input" className="task-form-label">
          DESCRIPTION
        </label>
        <textarea
          id="task-description-input"
          className="task-form-textarea"
          placeholder="Detail the key objectives and milestones..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
        />
      </div>

      {/* ═══ Due Date ═══ */}
      <div className="task-form-group">
        <label htmlFor="task-duedate-input" className="task-form-label">
          DUE DATE
        </label>
        <div className="task-form-input-icon">
          <input
            type="date"
            id="task-duedate-input"
            className="task-form-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      {/* ═══ Project / Category ═══ */}
      <div className="task-form-group">
        <label htmlFor="task-category-input" className="task-form-label">
          PROJECT / CATEGORY
        </label>
        <div className="task-form-input-icon">
          <select
            id="task-category-input"
            className="task-form-input task-form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Project</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Fitness">Fitness</option>
            <option value="Finance">Finance</option>
          </select>
        </div>
      </div>

      {/* ═══ Priority Level ═══ */}
      <div className="task-form-group">
        <label className="task-form-label">PRIORITY LEVEL</label>
        <div className="priority-toggle">
          {priorities.map((p) => (
            <button
              key={p}
              type="button"
              className={`priority-toggle-btn ${priority === p ? `active priority-${p.toLowerCase()}` : ''}`}
              onClick={() => setPriority(p)}
            >
              {p.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ Submit Button ═══ */}
      <button type="submit" className="task-form-submit" id="task-form-submit-btn">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="16"></line>
          <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
        {buttonText}
      </button>
    </form>
  );
};

export default TaskForm;
