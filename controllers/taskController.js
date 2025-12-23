/**
 * Task Controller
 * This file contains all controller functions for Task CRUD operations
 * Controllers handle the business logic and interact with the database
 */

// Import the Task model
const Task = require('../models/Task');

/**
 * GET /api/tasks
 * Get all tasks with optional filtering and sorting
 * Query parameters: status, priority, sort, page, limit
 */
const getAllTasks = async (req, res) => {
  try {
    // Extract query parameters for filtering
    const { status, priority, sort = '-createdAt', page = 1, limit = 10 } = req.query;

    // Build filter object based on query parameters
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Fetch tasks from database with filtering, sorting, and pagination
    const tasks = await Task.find(filter)
      .sort(sort) // Sort by specified field (default: newest first)
      .skip(skip) // Skip records for pagination
      .limit(parseInt(limit)); // Limit number of results

    // Get total count for pagination metadata
    const total = await Task.countDocuments(filter);

    // Return success response with tasks and pagination info
    res.status(200).json({
      success: true,
      count: tasks.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: tasks,
    });
  } catch (error) {
    // Return error response
    res.status(500).json({
      success: false,
      message: 'Error fetching tasks',
      error: error.message,
    });
  }
};

/**
 * GET /api/tasks/:id
 * Get a single task by ID
 */
const getTaskById = async (req, res) => {
  try {
    // Find task by ID from request parameters
    const task = await Task.findById(req.params.id);

    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Return success response with task data
    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }

    // Return error response
    res.status(500).json({
      success: false,
      message: 'Error fetching task',
      error: error.message,
    });
  }
};

/**
 * POST /api/tasks
 * Create a new task
 */
const createTask = async (req, res) => {
  try {
    // Extract task data from request body
    const { title, description, status, priority, dueDate, tags } = req.body;

    // Validate required fields
    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is required',
      });
    }

    // Create new task in database
    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      tags,
    });

    // Return success response with created task
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      });
    }

    // Return error response
    res.status(500).json({
      success: false,
      message: 'Error creating task',
      error: error.message,
    });
  }
};

/**
 * PUT /api/tasks/:id
 * Update an existing task (full update)
 */
const updateTask = async (req, res) => {
  try {
    // Find task by ID and update with new data
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return updated document
        runValidators: true, // Run schema validators on update
      }
    );

    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Return success response with updated task
    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      });
    }

    // Return error response
    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message,
    });
  }
};

/**
 * PATCH /api/tasks/:id
 * Partially update an existing task (partial update)
 */
const patchTask = async (req, res) => {
  try {
    // Find task by ID and update only provided fields
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body }, // Only update fields provided in request body
      {
        new: true,
        runValidators: true,
      }
    );

    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Return success response with updated task
    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      });
    }

    // Return error response
    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message,
    });
  }
};

/**
 * DELETE /api/tasks/:id
 * Delete a task by ID
 */
const deleteTask = async (req, res) => {
  try {
    // Find and delete task by ID
    const task = await Task.findByIdAndDelete(req.params.id);

    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    // Return success response
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: {},
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }

    // Return error response
    res.status(500).json({
      success: false,
      message: 'Error deleting task',
      error: error.message,
    });
  }
};

// Export all controller functions
module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  patchTask,
  deleteTask,
};

