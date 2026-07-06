import React from 'react';
import './TaskCard.css';

const TaskCard = ({ task, onEdit, onDelete, onComplete }) => {
  const isCompleted = task.status === 'Completed';
  
  // Determine priority level for badge display
  const priority = task.priority || 'Medium';
  const priorityClass = priority.toLowerCase();

  // Format due date for display
  const formatDueDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = date - now;
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Due Today';
    if (diffDays === 1) return 'Due Tomorrow';
    if (diffDays === -1) return 'Due Yesterday';
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays <= 7) return `In ${diffDays} days`;
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    });
  };

  const dueDateText = formatDueDate(task.dueDate);

  return (
    <div className={`task-card ${isCompleted ? 'completed' : ''} priority-${priorityClass}`} id={`task-${task._id}`}>
      {/* Checkbox */}
      <div className="task-card-left">
        <button 
          className={`task-check-btn ${isCompleted ? 'checked' : ''}`}
          onClick={() => !isCompleted && onComplete(task._id)}
          aria-label={isCompleted ? 'Task completed' : 'Mark as complete'}
          disabled={isCompleted}
        >
          {isCompleted && (
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="task-card-content">
        <h3 className={`task-title ${isCompleted ? 'strikethrough' : ''}`}>
          {task.title}
        </h3>
        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}
        <div className="task-meta">
          {dueDateText && (
            <span className={`task-due ${isCompleted ? '' : (dueDateText.includes('overdue') ? 'overdue' : '')}`}>
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              {isCompleted ? `Completed` : dueDateText}
            </span>
          )}
          {!isCompleted && (
            <span className={`task-priority-badge ${priorityClass}`}>
              {priority.toUpperCase()}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="task-card-actions">
        {!isCompleted && (
          <button className="icon-action-btn edit" onClick={() => onEdit(task)} aria-label="Edit task">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
        )}
        <button className="icon-action-btn delete" onClick={() => onDelete(task._id)} aria-label="Delete task">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
