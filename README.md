# CRUD Application

A RESTful API built with Node.js, Express, and MongoDB for managing tasks. This application demonstrates a complete CRUD (Create, Read, Update, Delete) implementation with proper error handling, validation, and documentation.

## Features

- ✅ Full CRUD operations for Tasks
- ✅ MongoDB database integration with Mongoose
- ✅ Input validation and error handling
- ✅ RESTful API design
- ✅ Pagination and filtering support
- ✅ Comprehensive error handling middleware
- ✅ Well-documented code with comments

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (Node Package Manager)
- **MongoDB** (local installation or MongoDB Atlas account)

## Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   git clone https://github.com/merdan033/CRUD-App.git
   cd CRUD-App
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/crud-app
   ```
   
   For MongoDB Atlas, use:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crud-app
   ```

4. **Start the server**:
   ```bash
   npm start
   ```

   The server will start on `http://localhost:3000`

## Database Configuration

### Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/crud-app`

### MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Replace `<username>`, `<password>`, and `<cluster>` in the connection string
5. Add your IP address to the whitelist

## API Endpoints

Base URL: `http://localhost:3000/api/tasks`

### 1. Get All Tasks

**GET** `/api/tasks`

Retrieve all tasks with optional filtering and pagination.

**Query Parameters:**
- `status` (optional): Filter by status (`pending`, `in-progress`, `completed`)
- `priority` (optional): Filter by priority (`low`, `medium`, `high`)
- `sort` (optional): Sort field (default: `-createdAt` for newest first)
- `page` (optional): Page number (default: `1`)
- `limit` (optional): Items per page (default: `10`)

**Example Request:**
```bash
curl http://localhost:3000/api/tasks?status=pending&page=1&limit=5
```

**Example Response:**
```json
{
  "success": true,
  "count": 5,
  "total": 10,
  "page": 1,
  "pages": 2,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
      "title": "Complete project",
      "description": "Finish the CRUD application",
      "status": "pending",
      "priority": "high",
      "dueDate": "2024-12-31T00:00:00.000Z",
      "tags": ["work", "urgent"],
      "createdAt": "2024-12-23T10:00:00.000Z",
      "updatedAt": "2024-12-23T10:00:00.000Z"
    }
  ]
}
```

### 2. Get Single Task

**GET** `/api/tasks/:id`

Retrieve a single task by its ID.

**Example Request:**
```bash
curl http://localhost:3000/api/tasks/60f7b3b3b3b3b3b3b3b3b3b3
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "title": "Complete project",
    "description": "Finish the CRUD application",
    "status": "pending",
    "priority": "high",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "tags": ["work", "urgent"],
    "createdAt": "2024-12-23T10:00:00.000Z",
    "updatedAt": "2024-12-23T10:00:00.000Z"
  }
}
```

### 3. Create Task

**POST** `/api/tasks`

Create a new task.

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description",
  "status": "pending",
  "priority": "medium",
  "dueDate": "2024-12-31T00:00:00.000Z",
  "tags": ["work"]
}
```

**Required Fields:**
- `title` (string, required)

**Optional Fields:**
- `description` (string)
- `status` (enum: `pending`, `in-progress`, `completed`, default: `pending`)
- `priority` (enum: `low`, `medium`, `high`, default: `medium`)
- `dueDate` (date, must be in the future)
- `tags` (array of strings)

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Node.js",
    "description": "Complete Node.js tutorial",
    "priority": "high",
    "tags": ["learning", "programming"]
  }'
```

**Example Response:**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "title": "Learn Node.js",
    "description": "Complete Node.js tutorial",
    "status": "pending",
    "priority": "high",
    "tags": ["learning", "programming"],
    "createdAt": "2024-12-23T10:00:00.000Z",
    "updatedAt": "2024-12-23T10:00:00.000Z"
  }
}
```

### 4. Update Task (Full Update)

**PUT** `/api/tasks/:id`

Fully update an existing task. All fields must be provided.

**Example Request:**
```bash
curl -X PUT http://localhost:3000/api/tasks/60f7b3b3b3b3b3b3b3b3b3b3 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Task",
    "description": "Updated description",
    "status": "in-progress",
    "priority": "high",
    "tags": ["updated"]
  }'
```

### 5. Update Task (Partial Update)

**PATCH** `/api/tasks/:id`

Partially update an existing task. Only provided fields will be updated.

**Example Request:**
```bash
curl -X PATCH http://localhost:3000/api/tasks/60f7b3b3b3b3b3b3b3b3b3b3 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed"
  }'
```

**Example Response:**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "title": "Learn Node.js",
    "status": "completed",
    ...
  }
}
```

### 6. Delete Task

**DELETE** `/api/tasks/:id`

Delete a task by its ID.

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/60f7b3b3b3b3b3b3b3b3b3b3
```

**Example Response:**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {}
}
```

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message",
  "errors": ["Additional error details"] // Optional
}
```

### Common Error Codes

- `400` - Bad Request (validation errors, invalid input)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error

**Example Error Response:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    "Title is required",
    "Status must be one of: pending, in-progress, completed"
  ]
}
```

## Testing with Postman

1. **Import Collection**: Create a new collection in Postman
2. **Set Base URL**: Use `http://localhost:3000/api/tasks`
3. **Test Endpoints**:
   - Create a task (POST)
   - Get all tasks (GET)
   - Get single task (GET with ID)
   - Update task (PUT/PATCH)
   - Delete task (DELETE)

## Testing with cURL

All endpoints can be tested using cURL commands. See examples in the API Endpoints section above.

## Project Structure

```
CRUD-App/
├── config/
│   └── db.js              # Database connection configuration
├── controllers/
│   └── taskController.js  # Task CRUD controller functions
├── middleware/
│   └── errorHandler.js    # Error handling middleware
├── models/
│   └── Task.js            # Task MongoDB schema/model
├── routes/
│   └── taskRoutes.js      # Task API routes
├── .env                   # Environment variables (not in git)
├── .gitignore             # Git ignore file
├── package.json           # Project dependencies and scripts
├── server.js              # Main server file
└── README.md              # This file
```

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **dotenv** - Environment variable management
- **body-parser** - Request body parsing

## Development

### Running the Server

```bash
npm start
```

### Environment Variables

Create a `.env` file with:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/crud-app
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC

## Author

Merdan

## Support

For issues and questions, please open an issue on GitHub: [https://github.com/merdan033/CRUD-App](https://github.com/merdan033/CRUD-App)

