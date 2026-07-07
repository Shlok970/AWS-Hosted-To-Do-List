import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import * as taskService from '../services/taskService';
import TaskCard from '../components/TaskCard';
import { calculateStreak, calculateProductivityTrend } from '../utils/statsCalculator';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showSearch, setShowSearch] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await taskService.getTasks(searchTerm, filterStatus);
      setTasks(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch tasks.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, filterStatus]);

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
      setError('Failed to delete task.');
    }
  };

  const handleComplete = async (id) => {
    try {
      await taskService.completeTask(id);
      fetchTasks();
    } catch (err) {
      console.error(err);
      setError('Failed to complete task.');
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    navigate('/create', { state: { editTask: task } });
  };

  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const totalTasks = tasks.length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const streak = calculateStreak(tasks);
  const prodTrend = calculateProductivityTrend(tasks);

  // Filter tasks by category
  const filteredTasks = activeCategory === 'All' 
    ? tasks 
    : tasks.filter(t => t.category === activeCategory);

  const pendingTasksList = filteredTasks.filter(t => t.status !== 'Completed');
  const completedTasksList = filteredTasks.filter(t => t.status === 'Completed');

  const categories = ['All', 'Work', 'Personal', 'Fitness', 'Finance'];

  // SVG circular progress
  const circleRadius = 40;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  // Get time-of-day greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const firstName = user?.name ? user.name.split(' ')[0] : 'Alex';

  return (
    <div className="dashboard-container" id="dashboard">
      {/* ═══ Top Header ═══ */}
      <header className="dash-top-header">
        <div className="dash-brand">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 11 12 14 22 4"></polyline>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          </svg>
          <span>TaskFlow</span>
        </div>
        <div className="dash-header-actions">
          <button 
            className="header-icon-btn" 
            aria-label="Search"
            onClick={() => setShowSearch(!showSearch)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
        </div>
      </header>

      {/* ═══ Search Bar (toggle) ═══ */}
      {showSearch && (
        <div className="dash-search-bar">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
        </div>
      )}

      {/* ═══ Greeting Section ═══ */}
      <section className="dash-greeting">
        <h1>Hello, {firstName}!</h1>
        <p>Let's power through your day.</p>
      </section>

      {/* ═══ Daily Goal & Streak Cards ═══ */}
      <section className="dash-stats">
        <div className="stat-card goal-card">
          <div className="goal-content">
            <span className="stat-label">DAILY GOAL</span>
            <h3 className="goal-text">{progressPercent}% of daily tasks completed</h3>
            <Link to="/trends" className="view-analytics-btn">
              View Analytics
            </Link>
          </div>
          <div className="progress-ring-container">
            <svg className="progress-ring" width="96" height="96" viewBox="0 0 96 96">
              <circle
                className="progress-ring-bg"
                cx="48" cy="48" r={circleRadius}
                fill="none"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="6"
              />
              <circle
                className="progress-ring-fill"
                cx="48" cy="48" r={circleRadius}
                fill="none"
                stroke="white"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform="rotate(-90 48 48)"
              />
              <text x="48" y="44" textAnchor="middle" className="progress-ring-text" fill="white" fontSize="20" fontWeight="700">
                {progressPercent}%
              </text>
            </svg>
          </div>
        </div>

        <div className="stat-card streak-card">
          <div className="streak-icon">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
          </div>
          <div className="streak-info">
            <h3>{streak} Day</h3>
            <p>Current Streak</p>
          </div>
        </div>
      </section>

      {/* ═══ Categories ═══ */}
      <section className="dash-categories">
        <h2 className="section-label">Categories</h2>
        <div className="category-chips">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'Work' && '💼 '}
              {cat === 'Personal' && '👤 '}
              {cat === 'Fitness' && '🏃 '}
              {cat === 'Finance' && '💰 '}
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ═══ Tasks for Today ═══ */}
      <section className="dash-task-section">
        <div className="section-header">
          <h2 className="section-title">Tasks for Today</h2>
          <button className="view-all-btn" onClick={() => setFilterStatus('')}>View All</button>
        </div>

        {error && <div className="dashboard-error">{error}</div>}

        {loading ? (
          <div className="loading-skeleton">
            <div className="skeleton-card"></div>
            <div className="skeleton-card"></div>
            <div className="skeleton-card"></div>
          </div>
        ) : pendingTasksList.length === 0 && completedTasksList.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
              </svg>
            </div>
            <h3>No tasks yet</h3>
            <p>Create your first task to get started!</p>
            <Link to="/create" className="empty-cta-btn">+ Create Task</Link>
          </div>
        ) : (
          <div className="tasks-list">
            {pendingTasksList.map(task => (
              <TaskCard 
                key={task._id} 
                task={task} 
                onEdit={handleEditClick} 
                onDelete={handleDelete} 
                onComplete={handleComplete} 
              />
            ))}
            {completedTasksList.length > 0 && (
              <>
                {completedTasksList.slice(0, 3).map(task => (
                  <TaskCard 
                    key={task._id} 
                    task={task} 
                    onEdit={handleEditClick} 
                    onDelete={handleDelete} 
                    onComplete={handleComplete} 
                  />
                ))}
              </>
            )}
          </div>
        )}
      </section>

      {/* ═══ Analytics Preview Cards ═══ */}
      <section className="dash-analytics">
        <div className="analytics-card productivity-card">
          <div className="analytics-card-content">
            <span className="analytics-icon">{prodTrend >= 0 ? '📈' : '📉'}</span>
            <p>Productivity {prodTrend >= 0 ? 'up' : 'down'}<br/><strong>{Math.abs(prodTrend)}% this week</strong></p>
          </div>
        </div>
        <div className="analytics-card focus-card">
          <div className="analytics-card-content">
            <span className="analytics-icon">🎯</span>
            <p>Focus Session<br/><strong>Ready</strong></p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
