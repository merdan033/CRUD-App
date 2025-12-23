/**
 * Database Connection Module
 * This file handles the MongoDB database connection using Mongoose
 */

// Import mongoose library for MongoDB connection
const mongoose = require('mongoose');

/**
 * Connect to MongoDB database
 * Uses async/await for better error handling
 * Connection string is read from environment variables
 */
const connectDB = async () => {
  try {
    // Get MongoDB connection URI from environment variables
    // Falls back to local MongoDB if MONGODB_URI is not set
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/crud-app';

    // Connection options for Mongoose
    const options = {
      // Use new URL parser
      useNewUrlParser: true,
      // Use new server discovery and monitoring engine
      useUnifiedTopology: true,
    };

    // Attempt to connect to MongoDB
    const conn = await mongoose.connect(mongoURI, options);

    // Log successful connection
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);

    // Return the connection object (optional, for advanced usage)
    return conn;
  } catch (error) {
    // Log error if connection fails
    console.error('Error connecting to MongoDB:', error.message);
    
    // Exit process with failure code
    // This ensures the application doesn't continue without database connection
    process.exit(1);
  }
};

// Export the connectDB function to be used in server.js
module.exports = connectDB;

