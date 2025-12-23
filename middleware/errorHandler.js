/**
 * Error Handling Middleware
 * This file contains centralized error handling middleware
 * Handles all errors consistently across the application
 */

/**
 * 404 Not Found Middleware
 * This middleware handles requests to routes that don't exist
 * Should be placed after all route definitions
 */
const notFound = (req, res, next) => {
  // Create error object for route not found
  const error = new Error(`Route not found - ${req.originalUrl}`);
  error.status = 404;
  
  // Pass error to next middleware (error handler)
  next(error);
};

/**
 * Global Error Handler Middleware
 * This is the central error handling function
 * Catches all errors and returns consistent error responses
 */
const errorHandler = (err, req, res, next) => {
  // Get status code from error object or default to 500
  const statusCode = err.status || err.statusCode || 500;

  // Build error response object
  const errorResponse = {
    success: false,
    message: err.message || 'Internal Server Error',
    // Only include stack trace in development environment
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  };

  // Handle specific error types
  if (err.name === 'CastError') {
    // MongoDB CastError - Invalid ObjectId format
    errorResponse.message = 'Invalid ID format';
    errorResponse.statusCode = 400;
  } else if (err.name === 'ValidationError') {
    // Mongoose ValidationError - Schema validation failed
    errorResponse.message = 'Validation Error';
    errorResponse.errors = Object.values(err.errors).map((e) => e.message);
    errorResponse.statusCode = 400;
  } else if (err.name === 'MongoServerError' && err.code === 11000) {
    // MongoDB Duplicate Key Error
    errorResponse.message = 'Duplicate field value entered';
    errorResponse.statusCode = 400;
  }

  // Log error for debugging (in production, use proper logging service)
  console.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
  });

  // Send error response
  res.status(errorResponse.statusCode || statusCode).json(errorResponse);
};

// Export error handling middleware
module.exports = {
  notFound,
  errorHandler,
};

