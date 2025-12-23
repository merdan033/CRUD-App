/**
 * Task Routes
 * This file defines all RESTful API routes for Task operations
 * Routes map HTTP methods and URLs to controller functions
 */

// Import Express Router
const express = require('express');
const router = express.Router();

// Import task controller functions
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  patchTask,
  deleteTask,
} = require('../controllers/taskController');

/**
 * RESTful Routes for Tasks
 * 
 * GET    /api/tasks        - Get all tasks (with optional query params)
 * GET    /api/tasks/:id    - Get a single task by ID
 * POST   /api/tasks        - Create a new task
 * PUT    /api/tasks/:id    - Update a task (full update)
 * PATCH  /api/tasks/:id    - Update a task (partial update)
 * DELETE /api/tasks/:id    - Delete a task
 */

// Route: GET /api/tasks
// Description: Retrieve all tasks with optional filtering and pagination
// Query params: status, priority, sort, page, limit
router.get('/', getAllTasks);

// Route: GET /api/tasks/:id
// Description: Retrieve a single task by its ID
// Params: id (MongoDB ObjectId)
router.get('/:id', getTaskById);

// Route: POST /api/tasks
// Description: Create a new task
// Body: { title, description, status, priority, dueDate, tags }
router.post('/', createTask);

// Route: PUT /api/tasks/:id
// Description: Fully update an existing task
// Params: id (MongoDB ObjectId)
// Body: { title, description, status, priority, dueDate, tags }
router.put('/:id', updateTask);

// Route: PATCH /api/tasks/:id
// Description: Partially update an existing task
// Params: id (MongoDB ObjectId)
// Body: { any field(s) to update }
router.patch('/:id', patchTask);

// Route: DELETE /api/tasks/:id
// Description: Delete a task by its ID
// Params: id (MongoDB ObjectId)
router.delete('/:id', deleteTask);

// Export the router to be used in server.js
module.exports = router;

