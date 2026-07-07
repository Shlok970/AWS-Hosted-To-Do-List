import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import * as taskService from '../services/taskService';
import TaskCard from '../components/TaskCard';
import { calculateProductivityTrend } from '../utils/statsCalculator';
import './Projects.css';

const Projects = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filtering states
  const [activeFilter, setActiveFilter] = useState(null); // 'Status', 'DueDate', 'Priority', null

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      // In a real app, this might fetch only "Work" category tasks
      const data = await taskService.getTasks();
      // Filter out only work tasks for this specific view (or show all if you prefer)
      const workTasks = data.filter(t => t.category === 'Work' || !t.category);
      setTasks(workTasks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await taskService.deleteTask(id);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleComplete = async (id) => {
    try {
      await taskService.completeTask(id);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditClick = (task) => {
    navigate('/create', { state: { editTask: task } });
  };

  // Filter and search logic
  let filteredTasks = tasks;
  if (searchTerm) {
    filteredTasks = filteredTasks.filter(t => 
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }

  // Categorize for sections
  const inProgressTasks = filteredTasks.filter(t => t.status !== 'Completed');
  // For 'Upcoming', we can just take a slice of pending, or mock it if needed.
  // In a real app, we'd check due dates (e.g., due > today).
  // For Figma matching, let's just split inProgress if it has enough, or just show them all in In Progress.
  
  // To match Figma exactly, we might have "In Progress" and "Upcoming"
  // Let's assume upcoming are tasks due further out.
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const currentTasks = [];
  const upcomingTasks = [];
  
  inProgressTasks.forEach(t => {
    if (!t.dueDate) {
      currentTasks.push(t);
    } else {
      const dueDate = new Date(t.dueDate);
      if (dueDate > today) {
        upcomingTasks.push(t);
      } else {
        currentTasks.push(t);
      }
    }
  });

  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const projectProgress = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);
  const prodTrend = calculateProductivityTrend(tasks);

  return (
    <div className="projects-page">
      {/* ═══ Header ═══ */}
      <header className="proj-header">
        <div className="proj-brand">
          <span className="checklist-text">checklist</span> TaskFlow
        </div>
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
      </header>

      {/* ═══ Project Info ═══ */}
      <section className="proj-info">
        <div className="proj-label">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
          </svg>
          WORKSPACE
        </div>
        <h1>Work Project</h1>
        <p>Manage all high-priority deliverables, sprint tasks, and client communications for the Q4 product launch.</p>
        
        <div className="proj-actions">
          <button className="proj-btn proj-share-btn">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
            Share
          </button>
          <Link to="/create" className="proj-btn proj-new-task-btn">
            + New Task
          </Link>
        </div>
      </section>

      {/* ═══ Search & Filters ═══ */}
      <section className="proj-search-filters">
        <div className="proj-search">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            placeholder="Search tasks within Work..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="proj-filters">
          <button 
            className={`proj-filter-chip ${activeFilter === 'Status' ? 'active' : ''}`}
            onClick={() => setActiveFilter(activeFilter === 'Status' ? null : 'Status')}
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
            Status
          </button>
          <button 
            className={`proj-filter-chip ${activeFilter === 'DueDate' ? 'active' : ''}`}
            onClick={() => setActiveFilter(activeFilter === 'DueDate' ? null : 'DueDate')}
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            Due Date
          </button>
          <button 
            className={`proj-filter-chip ${activeFilter === 'Priority' ? 'active' : ''}`}
            onClick={() => setActiveFilter(activeFilter === 'Priority' ? null : 'Priority')}
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            Priority
          </button>
        </div>
      </section>

      {/* ═══ In Progress ═══ */}
      <section className="proj-section">
        <div className="section-title-with-badge">
          <h2>In Progress</h2>
          <span className="count-badge">{currentTasks.length}</span>
        </div>
        
        {loading ? (
           <p className="proj-loading">Loading tasks...</p>
        ) : currentTasks.length > 0 ? (
          <div className="proj-task-list">
            {currentTasks.map(task => (
              <TaskCard 
                key={task._id} 
                task={task} 
                onEdit={handleEditClick} 
                onDelete={handleDelete} 
                onComplete={handleComplete} 
              />
            ))}
          </div>
        ) : (
          <p className="proj-empty">No tasks in progress.</p>
        )}
      </section>

      {/* ═══ Velocity Card ═══ */}
      <section className="proj-velocity-card">
        <div className="velocity-info">
          <h3>Project Velocity</h3>
          <p>
            {prodTrend >= 0 
              ? `You're completing tasks ${prodTrend}% faster than last week. Flow state achieved!`
              : `Your task completion is down ${Math.abs(prodTrend)}% from last week. Let's get back on track!`
            }
          </p>
        </div>
        <div className="velocity-ring-container">
           <svg viewBox="0 0 36 36" className="velocity-ring">
            <path
              className="velocity-ring-bg"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="velocity-ring-fill"
              strokeDasharray={`${projectProgress}, 100`}
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <text x="18" y="18" className="velocity-ring-val">{projectProgress}%</text>
            <text x="18" y="24" className="velocity-ring-label">DONE</text>
          </svg>
        </div>
      </section>

      {/* ═══ Upcoming ═══ */}
      {upcomingTasks.length > 0 && (
        <section className="proj-section">
          <h2>Upcoming</h2>
          <div className="proj-task-list">
            {upcomingTasks.map(task => (
               <TaskCard 
                 key={task._id} 
                 task={task} 
                 onEdit={handleEditClick} 
                 onDelete={handleDelete} 
                 onComplete={handleComplete} 
               />
            ))}
          </div>
        </section>
      )}

      {/* ═══ FAB (Mobile Only) ═══ */}
      <Link to="/create" className="fab-button" aria-label="Add new task">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </Link>
    </div>
  );
};

export default Projects;
