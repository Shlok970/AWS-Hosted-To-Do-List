// =============================================================
// DATABASE CONNECTION — Connects to MongoDB Atlas using Mongoose
// =============================================================

const mongoose = require('mongoose');

/**
 * connectDB()
 * -----------
 * Establishes a connection to the MongoDB Atlas cluster.
 * The connection string is read from the MONGODB_URI environment variable
 * (set in your .env file).
 *
 * We use async/await so the server can wait for the database to be ready
 * before it starts accepting requests.
 */
const connectDB = async () => {
  try {
    // mongoose.connect() returns a promise — we await it
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    // Log a friendly success message with the host name
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If the connection fails, log the error and stop the server
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit with failure code
  }
};

// Export so server.js can call connectDB() at startup
module.exports = connectDB;
