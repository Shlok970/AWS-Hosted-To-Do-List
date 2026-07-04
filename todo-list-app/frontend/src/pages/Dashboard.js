import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import * as taskService from '../services/taskService';

import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';

import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  
  const [editingTask, setEditingTask] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Use useCallback to memoize fetchTasks so it can be safely used in useEffect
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

  const handleCreateOrUpdateTask = async (taskData) => {
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask._id, taskData);
        setEditingTask(null); // Clear edit state
      } else {
        await taskService.createTask(taskData);
      }
      fetchTasks(); // Refresh list after saving
    } catch (err) {
      console.error(err);
      setError('Failed to save task.');
    }
  };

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
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to the form
  };

  const cancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="dashboard-container" id="dashboard">
      <header className="dashboard-header">
        <h2>Welcome, {user?.name}!</h2>
        <p>Manage your tasks efficiently.</p>
      </header>

      <section className="dashboard-form-section">
        <div className="form-header">
          <h3>{editingTask ? 'Edit Task' : 'Add New Task'}</h3>
          {editingTask && (
            <button className="cancel-edit-btn" onClick={cancelEdit}>
              Cancel Edit
            </button>
          )}
        </div>
        <TaskForm 
          onSubmit={handleCreateOrUpdateTask} 
          initialData={editingTask} 
          buttonText={editingTask ? 'Update Task' : 'Add Task'} 
        />
      </section>

      <section className="dashboard-controls">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <FilterBar activeFilter={filterStatus} onChange={setFilterStatus} />
      </section>

      {error && <div className="dashboard-error">{error}</div>}

      <section className="dashboard-task-list">
        {loading ? (
          <p className="loading-text">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="no-tasks-text">No tasks found. Create one above!</p>
        ) : (
          <div className="tasks-grid">
            {tasks.map(task => (
              <TaskCard 
                key={task._id} 
                task={task} 
                onEdit={handleEditClick} 
                onDelete={handleDelete} 
                onComplete={handleComplete} 
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
