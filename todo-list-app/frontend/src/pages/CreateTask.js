import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import * as taskService from '../services/taskService';
import TaskForm from '../components/TaskForm';
import { calculateDailyCapacity } from '../utils/statsCalculator';
import './CreateTask.css';

const CreateTask = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const [tasks, setTasks] = useState([]);
  
  // If we navigated here with a task to edit, use it
  const editingTask = location.state?.editTask || null;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await taskService.getTasks();
        setTasks(data);
      } catch (err) {
        console.error('Failed to fetch tasks for capacity calculation');
      }
    };
    fetchTasks();
  }, []);

  const capacityPercent = calculateDailyCapacity(tasks, 5);

  const handleCreateOrUpdateTask = async (taskData) => {
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask._id, taskData);
      } else {
        await taskService.createTask(taskData);
      }
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError('Failed to save task. Please try again.');
    }
  };

  return (
    <div className="create-task-page">
      {/* ═══ Header ═══ */}
      <header className="create-header">
        <button className="back-btn" onClick={() => navigate(-1)} aria-label="Go back">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <div className="create-brand">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 11 12 14 22 4"></polyline>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          </svg>
          <span>TaskFlow</span>
        </div>
        <div className="header-placeholder"></div> {/* For centering */}
      </header>

      {/* ═══ Title & Description ═══ */}
      <section className="create-intro">
        <h1>{editingTask ? 'Edit Task' : 'Add New Task'}</h1>
        <p>Fill in the details below to structure your workflow for the day.</p>
      </section>

      {error && <div className="create-error">{error}</div>}

      {/* ═══ Form Container ═══ */}
      <section className="create-form-container">
        <TaskForm 
          onSubmit={handleCreateOrUpdateTask}
          initialData={editingTask}
          buttonText={editingTask ? 'UPDATE TASK' : 'CREATE TASK'}
        />
      </section>

      {/* ═══ Daily Capacity Indicator ═══ */}
      <section className="capacity-indicator">
        <div className="capacity-ring-container">
          <svg viewBox="0 0 36 36" className="capacity-ring">
            <path
              className="capacity-ring-bg"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="capacity-ring-fill"
              strokeDasharray={`${capacityPercent}, 100`}
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <text x="18" y="20.35" className="capacity-ring-text">{capacityPercent}%</text>
          </svg>
        </div>
        <div className="capacity-info">
          <h4>Daily Capacity</h4>
          <p>Adding this task will bring you to {Math.min(capacityPercent + 20, 100)}% of your planned daily workload.</p>
        </div>
      </section>
    </div>
  );
};

export default CreateTask;
