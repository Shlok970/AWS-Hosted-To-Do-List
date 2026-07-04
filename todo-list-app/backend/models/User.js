// =============================================
// USER MODEL — Defines the User schema for MongoDB
// =============================================

const mongoose = require('mongoose');

/**
 * User Schema
 * -----------
 * Each document in the "users" collection will have these fields:
 *
 *  - name      : The user's display name (required).
 *  - email     : The user's email address (required, must be unique).
 *  - password  : The hashed password (required). We hash it in the
 *                controller, NOT in a pre-save hook.
 *  - createdAt : Timestamp for when the account was created.
 */
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true, // Prevents duplicate accounts with the same email
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
  },
  createdAt: {
    type: Date,
    default: Date.now, // Automatically set to the current date/time
  },
});

// Create and export the model so controllers can use it
module.exports = mongoose.model('User', userSchema);
