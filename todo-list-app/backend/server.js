// =============================================
// SERVER ENTRY POINT — Starts the Express app
// =============================================

// Step 1: Load environment variables from .env file
// This MUST be done first so process.env values are available everywhere.
require('dotenv').config();

// Step 2: Import required packages
const express = require('express');
const cors = require('cors');

// Step 3: Import our custom modules
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

// Step 4: Create the Express application
const app = express();

// -------------------------------------------------
// MIDDLEWARE SETUP
// -------------------------------------------------

// Enable CORS — allows the frontend (running on a different port) to
// make requests to this backend. You can restrict the origin in production.
app.use(cors());

// Parse incoming JSON request bodies
// Without this, req.body would be undefined for POST/PUT requests.
app.use(express.json());

// -------------------------------------------------
// ROUTE MOUNTING
// -------------------------------------------------
// All auth-related routes (register, login) are under /api/auth
app.use('/api/auth', authRoutes);

// All task-related routes (CRUD) are under /api/tasks
app.use('/api/tasks', taskRoutes);

// -------------------------------------------------
// ROOT ROUTE — Simple health check
// -------------------------------------------------
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the To-Do List API 🚀' });
});

// -------------------------------------------------
// GLOBAL ERROR HANDLER
// -------------------------------------------------
// Catches any errors that slip through the route handlers.
// Express recognizes this as an error handler because it has 4 parameters.
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

// -------------------------------------------------
// START THE SERVER
// -------------------------------------------------
const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start listening for requests
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
  });
});
