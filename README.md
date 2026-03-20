# Quora-Like Q&A Platform

A full-stack web application built with React and Express.js for asking questions and sharing answers.

## 📋 Features

- **User Management** - Create and manage user profiles
- **Questions** - Post and browse questions
- **Answers** - Submit answers to questions with voting system
- **API Documentation** - Interactive Swagger UI for testing endpoints
- **RESTful API** - Complete backend API with CORS support

## 🛠️ Tech Stack

| Component  | Technology |
|-----------|-----------|
| Frontend  | React 19 + Vite |
| Backend   | Express.js |
| Database  | JSON (lowdb) |
| Docs      | Swagger/OpenAPI |

## ⚙️ Prerequisites

- Node.js 14+ and npm

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
cd backend && npm install && cd ..
```

### 2. Start the Development Server

```bash
npm start
```

This will run:
- **Frontend**: http://localhost:5173 (React app)
- **Backend**: http://localhost:3001 (Express server)
- **API Docs**: http://localhost:3001/api-docs (Swagger UI)

### 3. View the App

Open the frontend URL in your browser to see the application running.

## 📚 Project Structure

```
├── src/                    # React frontend code
│   ├── App.jsx            # Main React component
│   ├── api.js             # API calls to backend
│   └── ...
├── backend/               # Express backend server
│   ├── src/
│   │   ├── app.js         # Express app setup
│   │   ├── routes/        # API endpoints
│   │   └── db.js          # Database initialization
│   └── data/
│       └── db.json        # JSON database storage
└── package.json           # Project dependencies
```

## 📡 Available API Endpoints

### Users
- `POST /users` - Create a new user
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID

### Questions
- `POST /questions` - Post a new question
- `GET /questions` - Get all questions
- `GET /questions/:id` - Get question with answers

### Answers
- `POST /questions/:questionId/answers` - Submit an answer
- `POST /answers/:id/vote` - Vote on an answer

For interactive testing, visit: http://localhost:3001/api-docs

## 📝 Available Commands

- `npm start` - Run both frontend and backend in development mode
- `npm run frontend` - Run only the React frontend on port 5173
- `npm run backend` - Run only the Express backend on port 3001

## 📧 Support

For questions or issues, please refer to the [Setup Summary](./SETUP_SUMMARY.md) for detailed implementation notes.
