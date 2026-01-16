# Contributing to ChordSnap

Thank you for your interest in contributing to ChordSnap! This document provides guidelines and instructions for contributing.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Setup](#development-setup)
4. [How to Contribute](#how-to-contribute)
5. [Coding Standards](#coding-standards)
6. [Testing](#testing)
7. [Pull Request Process](#pull-request-process)

---

## Code of Conduct

This project follows a Code of Conduct to ensure a welcoming environment for all contributors. Please be respectful and professional in all interactions.

---

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/ChordSnap.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Commit with clear messages
6. Push to your fork
7. Open a Pull Request

---

## Development Setup

See [SETUP.md](SETUP.md) for detailed setup instructions.

Quick start:

```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload

# Frontend
cd frontend
npm install
npm start
```

---

## How to Contribute

### Reporting Bugs

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Python/Node version)
- Screenshots if applicable

### Suggesting Features

Feature suggestions are welcome! Please:
- Check if the feature already exists or is planned
- Provide clear use case and benefit
- Consider implementation complexity
- Discuss in Issues before implementing

### Code Contributions

Areas where contributions are especially welcome:
- Bug fixes
- Performance improvements
- Documentation enhancements
- Test coverage
- UI/UX improvements
- New audio analysis features
- Mobile platform optimizations

---

## Coding Standards

### Python (Backend)

**Style Guide:** PEP 8

```python
# Use type hints
def analyze_audio(audio_data: bytes) -> AudioAnalysis:
    pass

# Docstrings for all functions
def process_audio(data: bytes) -> dict:
    """
    Process audio data and extract features

    Args:
        data: Raw audio bytes

    Returns:
        Dictionary containing analysis results
    """
    pass

# Use descriptive variable names
sample_rate = 44100  # Good
sr = 44100  # Avoid
```

**Formatting:**
```bash
# Install formatters
pip install black isort

# Format code
black app/
isort app/
```

### JavaScript (Frontend)

**Style Guide:** Airbnb JavaScript Style Guide

```javascript
// Use const/let, not var
const API_URL = 'http://localhost:8000';
let isRecording = false;

// Use arrow functions
const handlePress = () => {
  console.log('Button pressed');
};

// Destructure props
const Component = ({ title, onPress }) => {
  return <Button title={title} onPress={onPress} />;
};

// Use async/await
const fetchData = async () => {
  try {
    const response = await api.get('/data');
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
```

**Component Structure:**
```javascript
// 1. Imports
import React, { useState } from 'react';
import { View, Text } from 'react-native';

// 2. Component
const MyComponent = ({ prop1, prop2 }) => {
  // 3. Hooks
  const [state, setState] = useState(null);

  // 4. Handlers
  const handleAction = () => {
    // ...
  };

  // 5. Render
  return (
    <View>
      <Text>{prop1}</Text>
    </View>
  );
};

// 6. Styles
const styles = StyleSheet.create({
  // ...
});

// 7. Export
export default MyComponent;
```

---

## Testing

### Backend Testing

```bash
# Install test dependencies
pip install pytest pytest-asyncio

# Run tests
pytest

# With coverage
pytest --cov=app
```

Example test:
```python
def test_analyze_audio():
    # Arrange
    audio_data = load_test_audio()

    # Act
    result = analyze_audio(audio_data)

    # Assert
    assert result.success is True
    assert result.analysis is not None
```

### Frontend Testing

```bash
# Install test dependencies
npm install --save-dev jest @testing-library/react-native

# Run tests
npm test
```

Example test:
```javascript
import { render, fireEvent } from '@testing-library/react-native';
import RecordButton from './RecordButton';

test('starts recording on press', () => {
  const onStart = jest.fn();
  const { getByRole } = render(
    <RecordButton onStartRecording={onStart} />
  );

  fireEvent.press(getByRole('button'));
  expect(onStart).toHaveBeenCalled();
});
```

---

## Pull Request Process

### Before Submitting

1. **Test Your Changes:**
   - Run all tests
   - Test manually in development
   - Check for console errors/warnings

2. **Code Quality:**
   - Format code (black, prettier)
   - Remove debug statements
   - Update documentation

3. **Commit Messages:**
   ```
   feat: Add real-time chord display
   fix: Resolve audio recording crash on Android
   docs: Update API documentation
   refactor: Simplify audio processing pipeline
   test: Add tests for chord detection
   ```

   Format: `type: Description`

   Types:
   - `feat`: New feature
   - `fix`: Bug fix
   - `docs`: Documentation
   - `style`: Formatting
   - `refactor`: Code restructuring
   - `test`: Tests
   - `chore`: Maintenance

### Submitting a PR

1. **Create Pull Request:**
   - Clear title and description
   - Reference related issues
   - Include screenshots for UI changes
   - List breaking changes if any

2. **PR Template:**
   ```markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Testing
   - [ ] Unit tests pass
   - [ ] Manual testing completed
   - [ ] Tested on iOS
   - [ ] Tested on Android

   ## Screenshots (if applicable)

   ## Related Issues
   Fixes #123
   ```

3. **Review Process:**
   - Respond to feedback promptly
   - Make requested changes
   - Keep PR focused and small
   - Rebase if needed

### After Approval

- Squash commits if requested
- Ensure CI/CD passes
- Maintainer will merge

---

## Development Workflow

### Feature Development

```bash
# 1. Update main branch
git checkout main
git pull upstream main

# 2. Create feature branch
git checkout -b feature/my-feature

# 3. Make changes and commit
git add .
git commit -m "feat: Add my feature"

# 4. Push to your fork
git push origin feature/my-feature

# 5. Open Pull Request on GitHub
```

### Keeping Fork Updated

```bash
# Add upstream remote (once)
git remote add upstream https://github.com/original/ChordSnap.git

# Update fork
git checkout main
git fetch upstream
git merge upstream/main
git push origin main
```

---

## Questions?

- Open an issue for bugs or feature requests
- Join discussions in existing issues
- Reach out to maintainers

---

## Attribution

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to ChordSnap! 🎵
