# GitHub Commit Messages & Commands

This document contains suggested commit messages for each module and git commands to push to GitHub.

## Repository Setup

If you haven't initialized git yet, run:
```bash
git init
git remote add origin https://github.com/merdan033/CRUD-App.git
```

---

## Step 1: Project Setup Module

### Commit Message:
```
feat: initial project setup with Express server

- Initialize npm project with dependencies
- Create folder structure (config, models, controllers, routes, middleware)
- Set up Express server with basic configuration
- Add root route for health check
- Configure package.json scripts
- Add .gitignore file
```

### Git Commands:
```bash
git add .
git commit -m "feat: initial project setup with Express server

- Initialize npm project with dependencies
- Create folder structure (config, models, controllers, routes, middleware)
- Set up Express server with basic configuration
- Add root route for health check
- Configure package.json scripts
- Add .gitignore file"
```

---

## Step 2: Database Connection Module

### Commit Message:
```
feat: add MongoDB database connection

- Create config/db.js with Mongoose connection
- Implement async/await database connection
- Add connection error handling
- Integrate database connection in server.js
- Support for local MongoDB and MongoDB Atlas
```

### Git Commands:
```bash
git add config/db.js server.js
git commit -m "feat: add MongoDB database connection

- Create config/db.js with Mongoose connection
- Implement async/await database connection
- Add connection error handling
- Integrate database connection in server.js
- Support for local MongoDB and MongoDB Atlas"
```

---

## Step 3: Models Module

### Commit Message:
```
feat: implement Task model with MongoDB schema

- Create Task model with comprehensive schema
- Add field validation (title, description, status, priority)
- Implement enum validation for status and priority
- Add dueDate validation (no past dates)
- Include timestamps (createdAt, updatedAt)
- Add instance and static methods
- Create indexes for better query performance
```

### Git Commands:
```bash
git add models/Task.js
git commit -m "feat: implement Task model with MongoDB schema

- Create Task model with comprehensive schema
- Add field validation (title, description, status, priority)
- Implement enum validation for status and priority
- Add dueDate validation (no past dates)
- Include timestamps (createdAt, updatedAt)
- Add instance and static methods
- Create indexes for better query performance"
```

---

## Step 4: Controllers & Routes Module

### Commit Message:
```
feat: implement CRUD controllers and RESTful routes

- Create taskController with all CRUD operations
- Implement getAllTasks with filtering and pagination
- Add getTaskById, createTask, updateTask, patchTask, deleteTask
- Create RESTful routes in taskRoutes.js
- Integrate routes in server.js
- Add proper HTTP status codes and error handling
- Include comprehensive comments explaining each endpoint
```

### Git Commands:
```bash
git add controllers/taskController.js routes/taskRoutes.js server.js
git commit -m "feat: implement CRUD controllers and RESTful routes

- Create taskController with all CRUD operations
- Implement getAllTasks with filtering and pagination
- Add getTaskById, createTask, updateTask, patchTask, deleteTask
- Create RESTful routes in taskRoutes.js
- Integrate routes in server.js
- Add proper HTTP status codes and error handling
- Include comprehensive comments explaining each endpoint"
```

---

## Step 5: Error Handling Module

### Commit Message:
```
feat: add centralized error handling middleware

- Create errorHandler middleware for global error handling
- Implement 404 not found handler
- Add specific error type handling (CastError, ValidationError, etc.)
- Include development vs production error responses
- Add error logging functionality
- Integrate error middleware in server.js
```

### Git Commands:
```bash
git add middleware/errorHandler.js server.js
git commit -m "feat: add centralized error handling middleware

- Create errorHandler middleware for global error handling
- Implement 404 not found handler
- Add specific error type handling (CastError, ValidationError, etc.)
- Include development vs production error responses
- Add error logging functionality
- Integrate error middleware in server.js"
```

---

## Step 6: Testing & Documentation Module

### Commit Message:
```
docs: add comprehensive README and documentation

- Create detailed README.md with setup instructions
- Document all API endpoints with examples
- Include cURL and Postman testing instructions
- Add database configuration guide
- Document error responses and status codes
- Include project structure overview
- Add installation and usage instructions
```

### Git Commands:
```bash
git add README.md
git commit -m "docs: add comprehensive README and documentation

- Create detailed README.md with setup instructions
- Document all API endpoints with examples
- Include cURL and Postman testing instructions
- Add database configuration guide
- Document error responses and status codes
- Include project structure overview
- Add installation and usage instructions"
```

---

## Final Push to GitHub

### Push All Commits to Main Branch:
```bash
git branch -M main
git push -u origin main
```

### If you want to push all commits at once (after all commits are made):
```bash
# Make sure you're on the main branch
git checkout -b main  # if branch doesn't exist
# or
git branch -M main    # if you want to rename current branch

# Push to GitHub
git push -u origin main
```

---

## Alternative: Single Commit (All Modules at Once)

If you prefer to commit everything in one go:

### Commit Message:
```
feat: complete CRUD application implementation

- Project setup with Express and MongoDB
- Database connection configuration
- Task model with validation
- Full CRUD operations (Create, Read, Update, Delete)
- RESTful API routes
- Error handling middleware
- Comprehensive documentation
```

### Git Commands:
```bash
git add .
git commit -m "feat: complete CRUD application implementation

- Project setup with Express and MongoDB
- Database connection configuration
- Task model with validation
- Full CRUD operations (Create, Read, Update, Delete)
- RESTful API routes
- Error handling middleware
- Comprehensive documentation"

git branch -M main
git push -u origin main
```

---

## Quick Reference: All Commands in Sequence

```bash
# Initialize git (if not already done)
git init
git remote add origin https://github.com/merdan033/CRUD-App.git

# Step 1: Project Setup
git add .
git commit -m "feat: initial project setup with Express server"

# Step 2: Database Connection
git add config/db.js server.js
git commit -m "feat: add MongoDB database connection"

# Step 3: Models
git add models/Task.js
git commit -m "feat: implement Task model with MongoDB schema"

# Step 4: Controllers & Routes
git add controllers/taskController.js routes/taskRoutes.js server.js
git commit -m "feat: implement CRUD controllers and RESTful routes"

# Step 5: Error Handling
git add middleware/errorHandler.js server.js
git commit -m "feat: add centralized error handling middleware"

# Step 6: Documentation
git add README.md
git commit -m "docs: add comprehensive README and documentation"

# Final Push
git branch -M main
git push -u origin main
```

---

## Notes

- Make sure MongoDB is running (local) or MongoDB Atlas connection string is correct
- Create a `.env` file with your MongoDB connection string before running
- Test all endpoints after each module to ensure everything works
- The `.env` file should be in `.gitignore` (already included)

