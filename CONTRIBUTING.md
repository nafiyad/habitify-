# Contributing to Habitify

Thank you for your interest in contributing to Habitify! This document provides guidelines for contributing to the project.

## 🌟 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Your environment (OS, Node version, browser)

### Suggesting Features

Feature requests are welcome! Please create an issue with:
- Clear description of the feature
- Use case and benefits
- Any implementation ideas you have

### Code Contributions

1. **Fork the repository** and create your branch from `main`
2. **Follow the code style** used in the project
3. **Write meaningful commit messages**
4. **Test your changes** thoroughly
5. **Update documentation** if needed
6. **Submit a pull request**

## 🛠️ Development Setup

1. Clone your fork
   ```bash
   git clone https://github.com/nafiyad/habitify-.git
   cd habitify-
   ```

2. Install dependencies
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. Setup environment variables (see README.md)

4. Create a feature branch
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📝 Code Style

- Use ES6+ features
- Follow existing code formatting
- Write clear, descriptive variable names
- Add comments for complex logic
- Keep functions small and focused

### JavaScript/React
- Use functional components with hooks
- Use arrow functions where appropriate
- Use template literals for string concatenation
- Destructure props and state

### CSS/Tailwind
- Use Tailwind utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing

## 🧪 Testing

Before submitting a PR:
- [ ] Test in development mode
- [ ] Build for production and test
- [ ] Test on different screen sizes
- [ ] Test in light and dark mode
- [ ] Check for console errors
- [ ] Verify accessibility

## 📋 Pull Request Process

1. **Update documentation** for any new features
2. **Ensure all tests pass** (when available)
3. **Update CHANGELOG.md** with your changes
4. **Link related issues** in PR description
5. **Wait for review** from maintainers

### PR Title Format
- `feat: Add new feature`
- `fix: Fix bug in component`
- `docs: Update documentation`
- `style: Format code`
- `refactor: Refactor component`
- `test: Add tests`
- `chore: Update dependencies`

## 🤝 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Respect different viewpoints and experiences

## 📧 Questions?

Feel free to open an issue for any questions about contributing!

---

**Thank you for contributing to Habitify!** 🎯

