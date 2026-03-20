# Quick Reference Guide

## 🚀 Quick Access

### Server Status
```bash
# Check if server is running
curl http://localhost:3001/health

# View API docs in browser (when server is running)
http://localhost:3001/api-docs
```

## 📝 API Endpoints Reference

### Users
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/users` | Create user |
| GET | `/users` | Get all users |
| GET | `/users/{id}` | Get user by ID |

### Questions
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/questions` | Create question |
| GET | `/questions` | Get all questions |
| GET | `/questions/{id}` | Get question + answers |

### Answers
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/questions/{questionId}/answers` | Post answer |
| POST | `/answers/{id}/vote` | Vote on answer |

## 💻 Common Commands

```bash
# Install dependencies
cd backend && npm install

# Start development server (with auto-reload)
cd backend && npm run dev

# Start production server
cd backend && npm start

# Git commands
git status                                # Check status
git add .                                # Stage changes
git commit -m "feat: description"        # Commit
git push origin feature-name              # Push
git fetch upstream                        # Get latest
git merge upstream/develop                # Merge upstream
```

## 🧪 Test Example Request

```bash
# Test Health Endpoint
curl http://localhost:3001/health

# Create User
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe"}'

# Get All Users
curl http://localhost:3001/users

# Create Question (use actual userId from response above)
curl -X POST http://localhost:3001/questions \
  -H "Content-Type: application/json" \
  -d '{"title":"How to learn Node.js?","body":"I want to master it","userId":"user-id-here"}'

# Get All Questions
curl http://localhost:3001/questions
```

## 📋 GitHub Workflow Checklist

- [ ] Fork repository
- [ ] Clone your fork: `git clone <your-fork>`
- [ ] Add upstream: `git remote add upstream <main-repo>`
- [ ] Create branch: `git checkout -b feature/name develop`
- [ ] Make changes
- [ ] Add Swagger docs
- [ ] Test in Swagger UI
- [ ] Commit: `git commit -m "feat: description"`
- [ ] Sync: `git fetch upstream && git merge upstream/develop`
- [ ] Push: `git push origin feature/name`
- [ ] Create PR to `develop` branch
- [ ] Get reviewed
- [ ] Merge when approved

## 📂 File Locations

```
project/
├── backend/src/
│   ├── app.js ..................... Main server
│   ├── db.js ....................... Database
│   ├── swagger.js .................. OpenAPI config
│   └── routes/
│       ├── users.js ............... User endpoints
│       ├── questions.js ........... Question endpoints
│       └── answers.js ............. Answer endpoints
├── backend/data/db.json ........... Database file
├── CONTRIBUTING.md ............... Team guidelines
├── SETUP_SUMMARY.md .............. Full setup info
└── README.md ..................... Project overview
```

## 🔗 Important Links

- **Swagger UI:** `http://localhost:3001/api-docs`
- **Health Check:** `http://localhost:3001/health`
- **CONTRIBUTING.md** - Full collaboration guide
- **SETUP_SUMMARY.md** - Detailed setup information

## ⚡ Quick Tips

1. **Always test in Swagger UI** before submitting PR
2. **Add documentation** for every new endpoint
3. **Use meaningful commit messages** - helps others understand changes
4. **Keep your branch synced** with upstream develop
5. **Request reviews** from teammates before merging
6. **Use GitHub Issues** to track bugs and features

## 🆘 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3001 in use | `kill -9 $(lsof -t -i :3001)` |
| Module not found | `cd backend && npm install` |
| Changes not reflecting | Restart server (Ctrl+C, then `npm run dev`) |
| Database errors | Ensure `backend/data/db.json` exists |
| Git conflicts | `git pull upstream develop` to sync |

## 📞 Need Help?

1. Check **SETUP_SUMMARY.md** for detailed info
2. Check **CONTRIBUTING.md** for workflow help
3. Test endpoints in **Swagger UI** (`/api-docs`)
4. Check server logs in terminal
5. Ask in **GitHub Issues** or PR comments

---

**Bookmark this file for quick reference!** 📌
