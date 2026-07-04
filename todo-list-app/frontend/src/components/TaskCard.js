/**
 * TaskCard.js — Single Task Display Card
 *
 * Renders a card for one task showing:
 * - Title, description, due date, and status badge
 * - Action buttons for Edit, Delete, and Mark Complete
 *
 * Props:
 *   task       - The task object { _id, title, description, dueDate, status }
 *   onEdit     - Callback when Edit button is clicked
 *   onDelete   - Callback when Delete button is clicked
 *   onComplete - Callback when Mark Complete button is clicked
 */

import React from 'react';
import './TaskCard.css';

const TaskCard = ({ task, onEdit, onDelete, onComplete }) => {
  /**
   * Format the due date into a human-readable string
   * e.g., "July 5, 2026"
   */
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  /**
   * Truncate long descriptions to keep cards compact
   * Shows first 100 characters followed by "..."
   */
  const truncateText = (text, maxLength = 100) => {
    if (!text) return 'No description';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  // Determine if this task is completed (for conditional styling)
  const isCompleted = task.status === 'Completed';

  return (
    <div className="task-card" id={`task-card-${task._id}`}>
      {/* === Card Header: Title + Status Badge === */}
      <div className="task-card-header">
        <h3 className="task-card-title" id={`task-title-${task._id}`}>
          {task.title}
        </h3>
        <span
          className={`task-card-badge ${isCompleted ? 'badge-completed' : 'badge-pending'}`}
          id={`task-badge-${task._id}`}
        >
          {task.status || 'Pending'}
        </span>
      </div>

      {/* === Card Body: Description + Due Date === */}
      <p className="task-card-description" id={`task-desc-${task._id}`}>
        {truncateText(task.description)}
      </p>
      <p className="task-card-date" id={`task-date-${task._id}`}>
        📅 {formatDate(task.dueDate)}
      </p>

      {/* === Card Footer: Action Buttons === */}
      <div className="task-card-actions">
        {/* Edit Button — always visible */}
        <button
          className="task-btn task-btn-edit"
          id={`task-edit-btn-${task._id}`}
          onClick={() => onEdit(task)}
        >
          ✏️ Edit
        </button>

        {/* Mark Complete Button — only visible if task is Pending */}
        {!isCompleted && (
          <button
            className="task-btn task-btn-complete"
            id={`task-complete-btn-${task._id}`}
            onClick={() => onComplete(task._id)}
          >
            ✅ Complete
          </button>
        )}

        {/* Delete Button — always visible */}
        <button
          className="task-btn task-btn-delete"
          id={`task-delete-btn-${task._id}`}
          onClick={() => onDelete(task._id)}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
