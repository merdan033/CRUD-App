/**
 * Task Model
 * This file defines the MongoDB schema for Task documents
 * Tasks represent individual items that can be created, read, updated, and deleted
 */

// Import mongoose for schema definition
const mongoose = require('mongoose');

/**
 * Task Schema Definition
 * Defines the structure and validation rules for Task documents
 */
const taskSchema = new mongoose.Schema(
  {
    // Title field: Required string, trimmed of whitespace
    // This is the main identifier/name of the task
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },

    // Description field: Optional string for additional task details
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },

    // Status field: Enum with predefined values
    // Defaults to 'pending' when a new task is created
    status: {
      type: String,
      enum: {
        values: ['pending', 'in-progress', 'completed'],
        message: 'Status must be one of: pending, in-progress, completed',
      },
      default: 'pending',
    },

    // Priority field: Enum indicating task importance
    // Defaults to 'medium' priority
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },

    // Due date field: Optional date for when the task should be completed
    dueDate: {
      type: Date,
      validate: {
        validator: function (value) {
          // If dueDate is provided, it should not be in the past
          return !value || value >= new Date();
        },
        message: 'Due date cannot be in the past',
      },
    },

    // Tags field: Array of strings for categorizing tasks
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    // Schema options
    timestamps: true, // Automatically adds createdAt and updatedAt fields
    collection: 'tasks', // Explicitly set collection name
  }
);

/**
 * Index for better query performance
 * Creating an index on status field for faster filtering
 */
taskSchema.index({ status: 1 });

/**
 * Instance method: Check if task is overdue
 * Returns true if task has a due date that has passed and is not completed
 */
taskSchema.methods.isOverdue = function () {
  if (!this.dueDate || this.status === 'completed') {
    return false;
  }
  return new Date() > this.dueDate;
};

/**
 * Static method: Find all tasks by status
 * Example: Task.findByStatus('completed')
 */
taskSchema.statics.findByStatus = function (status) {
  return this.find({ status });
};

// Create and export the Task model
// This model will be used in controllers to interact with the database
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;

