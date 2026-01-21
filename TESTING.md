# 🧪 Testing Guide

This project includes comprehensive unit tests for React components using Jest and React Testing Library.

## Running Tests

```bash
cd frontend
npm test
```

To run tests in watch mode:
```bash
npm test -- --watch
```

To run tests with coverage:
```bash
npm test -- --coverage
```

## Test Structure

Tests are located in `frontend/src/components/__tests__/` directory:

- `AddTask.test.js` - Tests for the AddTask component
- `TaskFilter.test.js` - Tests for the TaskFilter component
- `TaskList.test.js` - Tests for the TaskList component

## Test Coverage

### AddTask Component Tests
- ✅ Renders input and button
- ✅ Disables button when input is empty
- ✅ Enables button when input has content
- ✅ Calls onAddTask when form is submitted
- ✅ Shows error for empty input
- ✅ Shows error for input exceeding 200 characters
- ✅ Shows character count
- ✅ Disables input and button when loading
- ✅ Clears input after successful submission

### TaskFilter Component Tests
- ✅ Renders all filter buttons
- ✅ Highlights active filter
- ✅ Calls onFilterChange when filter button is clicked
- ✅ All buttons are clickable

### TaskList Component Tests
- ✅ Renders empty state when no tasks
- ✅ Renders tasks when provided
- ✅ Calls onToggleTask when checkbox is clicked
- ✅ Calls onEditTask when edit button is clicked
- ✅ Calls onDeleteTask when delete button is clicked
- ✅ Does not call onDeleteTask when delete is cancelled
- ✅ Disables interactions when loading
- ✅ Shows completed tasks with strikethrough

## Adding New Tests

When adding new components, create test files following this pattern:

```javascript
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import YourComponent from '../YourComponent';

describe('YourComponent', () => {
  test('renders correctly', () => {
    render(<YourComponent />);
    // Your test assertions
  });
});
```

## Best Practices

1. **Test user behavior**, not implementation details
2. **Use semantic queries** (getByRole, getByLabelText, etc.)
3. **Test accessibility** with ARIA labels
4. **Mock external dependencies** (API calls, blockchain interactions)
5. **Keep tests simple and focused**
6. **Use descriptive test names**

## Mocking Blockchain Interactions

For testing components that interact with blockchain:

```javascript
// Mock ethers.js
jest.mock('ethers', () => ({
  BrowserProvider: jest.fn(),
  Contract: jest.fn(),
}));
```

## Continuous Integration

Tests should pass before merging code. Consider setting up CI/CD to run tests automatically.
