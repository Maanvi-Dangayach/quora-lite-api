# 📤 GitHub Upload Instructions

## Step-by-Step Guide to Upload Your Project

### Step 1: Create a GitHub Repository

1. Go to [https://github.com/new](https://github.com/new)
2. Enter repository name: `quora-lite-api` (or your preferred name)
3. Add description: "Quora-like Q&A platform REST API with Swagger documentation"
4. Choose visibility: 
   - Public (if sharing with team/publicly)
   - Private (if restricted access)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Step 2: Add GitHub Remote to Your Local Repository

Copy the repository URL from GitHub (looks like `https://github.com/YOUR-USERNAME/quora-lite-api.git`)

Then run:

```bash
cd /workspaces/codespaces-react

# Add the remote
git remote add origin https://github.com/YOUR-USERNAME/quora-lite-api.git

# Verify it was added
git remote -v
```

### Step 3: Rename Branch (if needed)

If you want to use `main` instead of `master`:

```bash
git branch -M main
```

### Step 4: Push to GitHub

```bash
# Push your code to GitHub
git push -u origin main

# Or if using master branch:
# git push -u origin master
```

### Step 5: Verify on GitHub

1. Refresh your GitHub repository page
2. You should see all your project files
3. The README.md will display automatically

---

## 🚀 After Initial Upload

### Creating Develop Branch

```bash
# Create and push develop branch
git checkout -b develop
git push -u origin develop
```

### Team Members: How to Fork & Clone

1. Go to your repository on GitHub
2. Click "Fork" button to create their own copy
3. Clone their fork:
   ```bash
   git clone https://github.com/THEIR-USERNAME/quora-lite-api.git
   cd quora-lite-api
   ```
4. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/YOUR-USERNAME/quora-lite-api.git
   ```
5. Create feature branch:
   ```bash
   git checkout -b feature/their-feature develop
   ```

### Pull Requests from Team Members

1. Team member pushes to their fork
2. Team member creates Pull Request from their fork's feature branch to your `develop` branch
3. You review the PR code
4. Merge when approved
5. Optional: Periodically merge `develop` into `main` for releases

---

## 📋 Verifying Your Upload

Once uploaded, verify these files are on GitHub:

**Root level:**
- ✅ `README.md` - Project overview
- ✅ `CONTRIBUTING.md` - Team collaboration guide
- ✅ `QUICK_REFERENCE.md` - Quick lookup
- ✅ `SETUP_SUMMARY.md` - Setup details
- ✅ `package.json` - Root dependencies
- ✅ `.gitignore` - Git ignore rules

**Backend:**
- ✅ `backend/src/app.js` - Main server
- ✅ `backend/src/db.js` - Database
- ✅ `backend/src/swagger.js` - Swagger config
- ✅ `backend/src/routes/` - API endpoints
- ✅ `backend/package.json` - Backend dependencies
- ✅ `backend/data/db.json` - Database

**Frontend:**
- ✅ `src/` - React components
- ✅ `public/` - Static assets
- ✅ `vite.config.js` - Vite config

---

## 🔗 What to Share with Your Team

Once on GitHub, share this link with your team:

```
https://github.com/YOUR-USERNAME/quora-lite-api
```

Team members should:
1. Fork the repository
2. Clone their fork
3. Follow the workflow in [CONTRIBUTING.md](./CONTRIBUTING.md)

---

## 🔐 Authentication Issues

If you get authentication errors when pushing:

**Option 1: Use Personal Access Token**
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token with `repo` scope
3. Copy the token
4. When prompted for password, paste the token

**Option 2: Use SSH**
1. Generate SSH key: `ssh-keygen -t ed25519`
2. Add to GitHub Settings → SSH and GPG keys
3. Use SSH URL instead: `git@github.com:YOUR-USERNAME/quora-lite-api.git`

---

## 📝 Git Commands Reference

```bash
# View your remote
git remote -v

# Change remote URL if needed
git remote set-url origin https://new-url-here

# Create new branch
git checkout -b branch-name

# Switch branches
git checkout branch-name

# Push new branch
git push -u origin branch-name

# Create pull request
# (Do this in GitHub UI after pushing)

# Sync with upstream (for team members)
git fetch upstream
git merge upstream/develop
git push origin develop
```

---

## ✅ Checklist Before Sharing

- [ ] Git repository initialized locally
- [ ] All files committed
- [ ] GitHub repository created
- [ ] Remote added: `git remote add origin ...`
- [ ] Code pushed: `git push -u origin main`
- [ ] Verified files on GitHub.com
- [ ] Develop branch created (optional but recommended)
- [ ] Repository URL ready to share

---

## 🎯 Your Repository is Ready!

Once you complete these steps, you'll have:
- ✅ Your code safely on GitHub
- ✅ Version control set up
- ✅ Easy collaboration tools ready
- ✅ Clear documentation for team members

Good luck with your project! 🚀
