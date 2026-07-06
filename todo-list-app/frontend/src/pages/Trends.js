import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import * as taskService from '../services/taskService';
import './Trends.css';

const Trends = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState('Weekly'); // 'Weekly' or 'Monthly'

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Derive stats
  const completedTasks = tasks.filter(t => t.status === 'Completed');
  // Sort by date (mocking recent completion)
  // In a real app we'd have a 'completedAt' field. We'll use 'updatedAt' or assume order.
  // We'll just take the last few completed tasks.
  const recentCompleted = [...completedTasks].slice(0, 3);

  return (
    <div className="trends-page">
      {/* ═══ Header ═══ */}
      <header className="trends-header">
        <div className="trends-brand">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 11 12 14 22 4"></polyline>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          </svg>
          TaskFlow
        </div>
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
      </header>

      {/* ═══ Page Title ═══ */}
      <section className="trends-title-sec">
        <span className="trends-label">PERFORMANCE INSIGHTS</span>
        <h1>Trends & Progress</h1>
        
        <div className="timeframe-toggle">
          <button 
            className={`time-btn ${timeframe === 'Weekly' ? 'active' : ''}`}
            onClick={() => setTimeframe('Weekly')}
          >
            Weekly
          </button>
          <button 
            className={`time-btn ${timeframe === 'Monthly' ? 'active' : ''}`}
            onClick={() => setTimeframe('Monthly')}
          >
            Monthly
          </button>
        </div>
      </section>

      {/* ═══ Completion Velocity (Mock Chart) ═══ */}
      <section className="trends-card">
        <div className="trends-card-header">
          <h3>Completion Velocity</h3>
          <span className="trend-up">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
              <polyline points="17 6 23 6 23 12"></polyline>
            </svg>
            +12% from last week
          </span>
        </div>
        <div className="velocity-chart-mock">
          {/* A simple CSS-based bar chart mock to represent the line graph in Figma */}
          <div className="v-bar-container"><div className="v-bar" style={{height: '30%'}}></div><span className="v-day">Mon</span></div>
          <div className="v-bar-container"><div className="v-bar" style={{height: '45%'}}></div><span className="v-day">Tue</span></div>
          <div className="v-bar-container"><div className="v-bar active" style={{height: '80%'}}></div><span className="v-day active">Wed</span></div>
          <div className="v-bar-container"><div className="v-bar" style={{height: '50%'}}></div><span className="v-day">Thu</span></div>
          <div className="v-bar-container"><div className="v-bar" style={{height: '65%'}}></div><span className="v-day">Fri</span></div>
          <div className="v-bar-container"><div className="v-bar" style={{height: '20%'}}></div><span className="v-day">Sat</span></div>
          <div className="v-bar-container"><div className="v-bar" style={{height: '40%'}}></div><span className="v-day">Sun</span></div>
        </div>
      </section>

      {/* ═══ Priority Distribution ═══ */}
      <section className="trends-card">
        <h3>Priority Distribution</h3>
        <div className="dist-bars">
          <div className="dist-row">
            <div className="dist-label-row">
              <span className="dist-name">Critical</span>
              <span className="dist-val">42%</span>
            </div>
            <div className="dist-track"><div className="dist-fill fill-critical" style={{width: '42%'}}></div></div>
          </div>
          
          <div className="dist-row">
            <div className="dist-label-row">
              <span className="dist-name">High</span>
              <span className="dist-val">35%</span>
            </div>
            <div className="dist-track"><div className="dist-fill fill-high" style={{width: '35%'}}></div></div>
          </div>
          
          <div className="dist-row">
            <div className="dist-label-row">
              <span className="dist-name">Medium</span>
              <span className="dist-val">23%</span>
            </div>
            <div className="dist-track"><div className="dist-fill fill-medium" style={{width: '23%'}}></div></div>
          </div>
        </div>
      </section>

      {/* ═══ Recently Completed ═══ */}
      <section className="trends-recent">
        <div className="section-title-with-link">
          <h2>Recently Completed</h2>
          <button className="view-archive-btn">View Archive</button>
        </div>
        
        {loading ? (
          <p className="trends-loading">Loading...</p>
        ) : recentCompleted.length > 0 ? (
          <div className="recent-list">
            {recentCompleted.map((task, idx) => (
              <div key={task._id} className="recent-item">
                <div className={`recent-icon ${idx === 0 ? 'red' : idx === 1 ? 'blue' : 'gray'}`}>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <div className="recent-info">
                  <h4>{task.title}</h4>
                  <div className="recent-meta">
                    <span>
                      <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect></svg>
                      {task.category || 'General'}
                    </span>
                    <span>
                      <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                      Completed recently
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="trends-empty">No recently completed tasks.</p>
        )}
      </section>

      {/* ═══ Powerhouse Tip ═══ */}
      <section className="powerhouse-tip">
        <div className="tip-content">
          <span className="tip-label">POWERHOUSE TIP</span>
          <h3>You've reached your flow state 3 times this week.</h3>
          <button className="tip-btn">See Analytics Breakdown</button>
        </div>
      </section>
    </div>
  );
};

export default Trends;
