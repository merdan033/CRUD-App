/**
 * Main server file for CRUD Application
 * This file sets up the Express server and initializes the application
 */

// Load environment variables from .env file
require('dotenv').config();

// Import required modules
const express = require('express');
const bodyParser = require('body-parser');

// Import database connection function
const connectDB = require('./config/db');

// Import routes
const taskRoutes = require('./routes/taskRoutes');

// Import error handling middleware
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Initialize Express application
const app = express();

// Middleware: Parse incoming request bodies in JSON format
// This allows us to access request.body in our routes
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Define the port - use environment variable or default to 3000
const PORT = process.env.PORT || 3000;

/**
 * Root route - Simple health check endpoint
 * GET / - Returns a simple message indicating server is running
 */
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Server running',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

/**
 * API Routes
 * Mount task routes at /api/tasks
 * All task-related endpoints will be prefixed with /api/tasks
 */
app.use('/api/tasks', taskRoutes);

/**
 * Error Handling Middleware
 * These must be placed after all route definitions
 */

// 404 Handler - Catch all routes that don't match any defined route
app.use(notFound);

// Global Error Handler - Handle all errors
app.use(errorHandler);

// Connect to MongoDB database
// This function is imported from config/db.js
connectDB();

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to see the server response`);
});

// Export the app for testing purposes
module.exports = app;

