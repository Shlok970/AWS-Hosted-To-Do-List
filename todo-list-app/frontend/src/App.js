import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateTask from './pages/CreateTask';
import Projects from './pages/Projects';
import Trends from './pages/Trends';

// A simple PrivateRoute component to protect the dashboard
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading session...</div>;
  return user ? children : <Navigate to="/login" />;
};

// A PublicRoute component to block logged-in users from accessing Login/Register
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading session...</div>;
  return !user ? children : <Navigate to="/dashboard" />;
};

function AppContent() {
  const { user } = useAuth();

  return (
    <Router>
      <div className={`App ${user ? 'authenticated' : ''}`}>
        <Navbar />
        <main className="main-content">
          <Routes>
            {/* Public Landing Page */}
            <Route path="/" element={<Home />} />
            
            {/* Authentication Pages */}
            <Route path="/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />
            
            <Route path="/register" element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } />
            
            {/* Protected Pages */}
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />

            <Route path="/create" element={
              <PrivateRoute>
                <CreateTask />
              </PrivateRoute>
            } />

            <Route path="/projects" element={
              <PrivateRoute>
                <Projects />
              </PrivateRoute>
            } />

            <Route path="/trends" element={
              <PrivateRoute>
                <Trends />
              </PrivateRoute>
            } />
            
            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
