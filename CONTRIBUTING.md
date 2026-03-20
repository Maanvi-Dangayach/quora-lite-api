# Contributing Guidelines

## Collaboration Workflow

This project uses Git and GitHub for version control. Follow these guidelines for smooth collaboration:

### Branch Strategy

1. **Main Branch** (`main` or `master`) - Production-ready code
2. **Develop Branch** (`develop`) - Integration branch for features
3. **Feature Branches** (`feature/feature-name`) - Individual feature development
4. **Bug Branches** (`bugfix/bug-name`) - Bug fixes

### For Team Members (Forking Workflow)

1. **Fork the Repository**
   - Click "Fork" on the main repository
   - This creates your own copy on GitHub

2. **Clone Your Fork**
   ```bash
   git clone https://github.com/YOUR-USERNAME/quora-lite-api.git
   cd quora-lite-api
   ```

3. **Add Upstream Remote**
   ```bash
   git remote add upstream https://github.com/PROJECT-LEAD/quora-lite-api.git
   ```

4. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name develop
   ```

5. **Make Your Changes**
   - Implement your feature
   - Add/update Swagger documentation for any new endpoints
   - Test thoroughly using the Swagger UI

6. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "feat: Add description of your feature"
   ```

7. **Stay Updated with Upstream**
   ```bash
   git fetch upstream
   git rebase upstream/develop
   ```

8. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

9. **Create a Pull Request**
   - Go to your fork on GitHub
   - Click "New Pull Request"
   - Select `develop` as the base branch (not `main`)
   - Provide a clear title and description
   - Link any related issues

### For Project Lead

1. **Create Master Repository**
   - Initialize with initial code and documentation
   - Create `main` and `develop` branches

2. **Review Pull Requests**
   - Request changes if needed
   - Provide constructive feedback
   - Approve when ready

3. **Merge Pull Requests**
   - Merge into `develop` first
   - Periodically merge `develop` into `main` for releases

4. **Manage Branches**
   - Keep branches organized
   - Delete merged branches

### Commit Message Format

Use descriptive commit messages following this format:

```
<type>: <subject>

<body>

<footer>
```

**Types:**
- `feat` - A new feature
- `fix` - A bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, semicolons, etc.)
- `refactor` - Code refactoring without feature changes
- `test` - Adding or updating tests
- `chore` - Dependency updates, build script changes, etc.

**Example:**
```
feat: Add voting functionality for answers

- Implement POST /answers/:id/vote endpoint
- Add Swagger documentation for vote endpoint
- Add validation for vote delta

Closes #123
```

### Code Review Checklist

Before approving a pull request, verify:

- [ ] Code follows project conventions
- [ ] All endpoints are documented with Swagger
- [ ] Tests pass (if applicable)
- [ ] No console errors or warnings
- [ ] Database schema is updated if needed
- [ ] Dependencies are properly added to package.json
- [ ] `.gitignore` entries are correct
- [ ] Documentation is clear and complete

### Issue Tracking

- Use GitHub Issues to report bugs and request features
- Include labels: `bug`, `enhancement`, `documentation`, etc.
- Link issues to pull requests: "Closes #issue-number"
- Use milestones to track progress

### Sync Fork with Upstream

Periodically sync your fork to stay updated:

```bash
git fetch upstream
git checkout develop
git merge upstream/develop
git push origin develop
```

### Resolving Conflicts

If there are merge conflicts:

```bash
git fetch upstream
git rebase upstream/develop
# Fix conflicts in editor
git add .
git rebase --continue
git push -f origin feature/your-feature-name
```

## Testing API Endpoints

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Visit Swagger UI:
   ```
   http://localhost:3001/api-docs
   ```

3. Test all endpoints through the UI before submitting PR

## Questions?

Ask in Pull Request comments or create a Discussion on GitHub.

Thank you for contributing! 🙏
