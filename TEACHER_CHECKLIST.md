# 📝 Teacher Review Checklist

**Project:** Quora-Like Q&A Platform (Full-Stack Application)

## ✅ How to Review This Project

### Step 1: Clone/Download the Repository
```bash
# Extract the ZIP or clone from git
cd codespaces-react
```

### Step 2: Install Dependencies
```bash
npm install
cd backend && npm install && cd ..
```

### Step 3: Run the Application
```bash
npm start
```

The application will start on:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001
- **API Docs**: http://localhost:3001/api-docs

### Step 4: Test the Features

#### In the Web App:
- [ ] Create a user
- [ ] Post a question
- [ ] Submit an answer to a question
- [ ] Vote on answers (upvote/downvote)

#### Using Swagger API Docs:
Visit http://localhost:3001/api-docs to:
- [ ] Test each REST endpoint interactively
- [ ] Review API documentation
- [ ] See request/response schemas

---

## 📂 Project Components

### Frontend (React + Vite)
- **Location**: `/src/`
- **Main File**: `src/App.jsx`
- **API Integration**: `src/api.js`
- **Styling**: `src/App.css`

### Backend (Express.js)
- **Location**: `/backend/src/`
- **Server Setup**: `backend/src/app.js`
- **API Routes**: `backend/src/routes/`
  - Users: `routes/users.js`
  - Questions: `routes/questions.js`
  - Answers: `routes/answers.js`
- **Database**: `backend/data/db.json` (JSON storage)

### Documentation
- `README.md` - Project overview and setup instructions
- `SETUP_SUMMARY.md` - Detailed implementation summary
- `QUICK_REFERENCE.md` - Quick command reference

---

## 🎯 Key Features Implemented

✅ **User Management System**
- Create user profiles
- Store user information

✅ **Question Posting**
- Post new questions
- View all questions
- Filter questions by ID

✅ **Answer Submission**
- Submit answers to questions
- Link answers to specific questions
- Display answers with questions

✅ **Voting System**
- Upvote/downvote answers
- Track vote counts

✅ **REST API**
- All endpoints follow REST conventions
- Comprehensive error handling
- CORS enabled for frontend communication

✅ **API Documentation**
- Swagger/OpenAPI 3.0 specification
- Interactive testing interface
- Complete endpoint documentation

---

## 📊 Technology Stack Used

| Layer  | Technology | Version |
|--------|-----------|---------|
| Frontend UI | React | 19.2.4 |
| Build Tool | Vite | 8.0.1 |
| Backend | Express.js | 4.18.2 |
| Database | lowdb | 6.0.1 |
| ID Generation | nanoid | 4.0.0 |
| API Docs | Swagger UI | 4.6.3 |
| Dev Tool | Nodemon | 2.0.22 |

---

## 🐛 Known Issues / Notes

- Initial startup may show nodemon restart messages (normal behavior)
- JSON database is stored in `backend/data/db.json`
- Data persists across server restarts

---

## 💡 Tips for Grading

1. **Code Quality**: Check `/backend/src/routes/` for RESTful API implementation
2. **Frontend**: Review `/src/App.jsx` for React component structure and state management
3. **API Integration**: Check `/src/api.js` for proper backend communication
4. **Database**: View `/backend/data/db.json` to see stored data structure
5. **Documentation**: Swagger UI provides great insight into API design

---

**Project Status**: ✅ Ready for Review

**Questions?** Refer to README.md or SETUP_SUMMARY.md
