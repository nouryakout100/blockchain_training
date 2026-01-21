import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskList from '../TaskList';

describe('TaskList Component', () => {
  const mockOnToggleTask = jest.fn();
  const mockOnEditTask = jest.fn();
  const mockOnDeleteTask = jest.fn();

  beforeEach(() => {
    mockOnToggleTask.mockClear();
    mockOnEditTask.mockClear();
    mockOnDeleteTask.mockClear();
    window.confirm = jest.fn(() => true);
  });

  test('renders empty state when no tasks', () => {
    render(
      <TaskList
        tasks={[]}
        onToggleTask={mockOnToggleTask}
        onEditTask={mockOnEditTask}
        onDeleteTask={mockOnDeleteTask}
        loading={false}
      />
    );
    
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument();
  });

  test('renders tasks when provided', () => {
    const tasks = [
      { id: 1, content: 'Task 1', completed: false },
      { id: 2, content: 'Task 2', completed: true }
    ];

    render(
      <TaskList
        tasks={tasks}
        onToggleTask={mockOnToggleTask}
        onEditTask={mockOnEditTask}
        onDeleteTask={mockOnDeleteTask}
        loading={false}
      />
    );
    
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });

  test('calls onToggleTask when checkbox is clicked', () => {
    const tasks = [{ id: 1, content: 'Task 1', completed: false }];

    render(
      <TaskList
        tasks={tasks}
        onToggleTask={mockOnToggleTask}
        onEditTask={mockOnEditTask}
        onDeleteTask={mockOnDeleteTask}
        loading={false}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockOnToggleTask).toHaveBeenCalledWith(1);
  });

  test('calls onEditTask when edit button is clicked', () => {
    const tasks = [{ id: 1, content: 'Task 1', completed: false }];

    render(
      <TaskList
        tasks={tasks}
        onToggleTask={mockOnToggleTask}
        onEditTask={mockOnEditTask}
        onDeleteTask={mockOnDeleteTask}
        loading={false}
      />
    );
    
    const editButton = screen.getByTitle('Edit task');
    fireEvent.click(editButton);
    
    expect(mockOnEditTask).toHaveBeenCalledWith(tasks[0]);
  });

  test('calls onDeleteTask when delete button is clicked and confirmed', () => {
    const tasks = [{ id: 1, content: 'Task 1', completed: false }];

    render(
      <TaskList
        tasks={tasks}
        onToggleTask={mockOnToggleTask}
        onEditTask={mockOnEditTask}
        onDeleteTask={mockOnDeleteTask}
        loading={false}
      />
    );
    
    const deleteButton = screen.getByTitle('Delete task');
    fireEvent.click(deleteButton);
    
    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDeleteTask).toHaveBeenCalledWith(1);
  });

  test('does not call onDeleteTask when delete is cancelled', () => {
    window.confirm = jest.fn(() => false);
    const tasks = [{ id: 1, content: 'Task 1', completed: false }];

    render(
      <TaskList
        tasks={tasks}
        onToggleTask={mockOnToggleTask}
        onEditTask={mockOnEditTask}
        onDeleteTask={mockOnDeleteTask}
        loading={false}
      />
    );
    
    const deleteButton = screen.getByTitle('Delete task');
    fireEvent.click(deleteButton);
    
    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDeleteTask).not.toHaveBeenCalled();
  });

  test('disables interactions when loading', () => {
    const tasks = [{ id: 1, content: 'Task 1', completed: false }];

    render(
      <TaskList
        tasks={tasks}
        onToggleTask={mockOnToggleTask}
        onEditTask={mockOnEditTask}
        onDeleteTask={mockOnDeleteTask}
        loading={true}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });

  test('shows completed tasks with strikethrough', () => {
    const tasks = [{ id: 1, content: 'Task 1', completed: true }];

    const { container } = render(
      <TaskList
        tasks={tasks}
        onToggleTask={mockOnToggleTask}
        onEditTask={mockOnEditTask}
        onDeleteTask={mockOnDeleteTask}
        loading={false}
      />
    );
    
    const taskItem = container.querySelector('.task-item.completed');
    expect(taskItem).toBeInTheDocument();
  });
});
