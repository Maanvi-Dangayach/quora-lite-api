# Quora Lite Backend API

A RESTful API for a Quora-like Q&A platform built with Express.js and Swagger/OpenAPI documentation.

## Features

- 👥 User Management - Create and retrieve users
- ❓ Question Management - Post and retrieve questions
- 💬 Answer Management - Post answers and vote on answers
- 📚 Swagger UI - Interactive API documentation
- 🗄️ JSON Database - Lightweight data persistence with lowdb

## Project Structure

```
backend/
├── src/
│   ├── app.js                 # Main application file
│   ├── db.js                  # Database initialization and connection
│   ├── swagger.js             # Swagger configuration
│   └── routes/
│       ├── users.js           # User endpoints
│       ├── questions.js       # Question endpoints
│       └── answers.js         # Answer endpoints
├── data/
│   └── db.json               # JSON database file
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The server will run on `http://localhost:3001`

## API Endpoints

### Users
- `POST /users` - Create a new user
- `GET /users` - Get all users
- `GET /users/:id` - Get a user by ID

### Questions
- `POST /questions` - Create a new question
- `GET /questions` - Get all questions
- `GET /questions/:id` - Get a question with all answers

### Answers
- `POST /questions/:questionId/answers` - Create an answer to a question
- `POST /answers/:id/vote` - Vote on an answer (upvote or downvote)

## API Documentation

Visit `http://localhost:3001/api-docs` to view the interactive Swagger UI documentation.

## Example Usage

### Create a User
```bash
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe"}'
```

### Create a Question
```bash
curl -X POST http://localhost:3001/questions \
  -H "Content-Type: application/json" \
  -d '{"title":"How to learn Node.js?","body":"I want to master Node.js","userId":"user-id-here"}'
```

### Post an Answer
```bash
curl -X POST http://localhost:3001/questions/question-id-here/answers \
  -H "Content-Type: application/json" \
  -d '{"body":"You can learn Node.js through online courses","userId":"user-id-here"}'
```

### Vote on an Answer
```bash
curl -X POST http://localhost:3001/answers/answer-id-here/vote \
  -H "Content-Type: application/json" \
  -d '{"delta":1}'
```

## Development

### Running in Development Mode
```bash
npm run dev
```

This uses `nodemon` to automatically restart the server on file changes.

### Running in Production Mode
```bash
npm start
```

## Technologies Used

- **Express.js** - Web framework
- **lowdb** - JSON database
- **nanoid** - ID generation
- **swagger-jsdoc** - Swagger documentation
- **swagger-ui-express** - Swagger UI
- **cors** - CORS middleware
- **nodemon** - Development server hot reload

## Contributing

When contributing to this project:
1. Create a feature branch from `develop`
2. Implement your changes with proper Swagger documentation
3. Test your endpoints using the Swagger UI
4. Submit a pull request for review
5. Ensure all endpoints are properly documented

## License

MIT

## Contact

For questions or issues, please open an issue on GitHub.
