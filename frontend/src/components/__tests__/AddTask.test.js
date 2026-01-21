import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import AddTask from '../AddTask';

describe('AddTask Component', () => {
  const mockOnAddTask = jest.fn();

  beforeEach(() => {
    mockOnAddTask.mockClear();
  });

  test('renders input and button', () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={false} />);
    
    expect(screen.getByPlaceholderText('What needs to be done?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add task/i })).toBeInTheDocument();
  });

  test('disables button when input is empty', () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={false} />);
    
    const button = screen.getByRole('button', { name: /add task/i });
    expect(button).toBeDisabled();
  });

  test('enables button when input has content', () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={false} />);
    
    const input = screen.getByPlaceholderText('What needs to be done?');
    const button = screen.getByRole('button', { name: /add task/i });
    
    fireEvent.change(input, { target: { value: 'Test task' } });
    
    expect(button).not.toBeDisabled();
  });

  test('calls onAddTask when form is submitted with valid input', () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={false} />);
    
    const input = screen.getByPlaceholderText('What needs to be done?');
    const button = screen.getByRole('button', { name: /add task/i });
    
    fireEvent.change(input, { target: { value: 'Test task' } });
    fireEvent.click(button);
    
    expect(mockOnAddTask).toHaveBeenCalledWith('Test task');
    expect(mockOnAddTask).toHaveBeenCalledTimes(1);
  });

  test('shows error for empty input', async () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={false} />);
    
    const input = screen.getByPlaceholderText('What needs to be done?');
    const button = screen.getByRole('button', { name: /add task/i });
    
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText(/task content cannot be empty/i)).toBeInTheDocument();
    });
    
    expect(mockOnAddTask).not.toHaveBeenCalled();
  });

  test('shows error for input exceeding 200 characters', async () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={false} />);
    
    const input = screen.getByPlaceholderText('What needs to be done?');
    const longText = 'a'.repeat(201);
    
    fireEvent.change(input, { target: { value: longText } });
    
    await waitFor(() => {
      expect(screen.getByText(/too long/i)).toBeInTheDocument();
    });
  });

  test('shows character count when input has content', () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={false} />);
    
    const input = screen.getByPlaceholderText('What needs to be done?');
    
    fireEvent.change(input, { target: { value: 'Test' } });
    
    expect(screen.getByText(/4\/200/i)).toBeInTheDocument();
  });

  test('disables input and button when loading', () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={true} />);
    
    const input = screen.getByPlaceholderText('What needs to be done?');
    const button = screen.getByRole('button', { name: /adding/i });
    
    expect(input).toBeDisabled();
    expect(button).toBeDisabled();
  });

  test('clears input after successful submission', () => {
    render(<AddTask onAddTask={mockOnAddTask} loading={false} />);
    
    const input = screen.getByPlaceholderText('What needs to be done?');
    const button = screen.getByRole('button', { name: /add task/i });
    
    fireEvent.change(input, { target: { value: 'Test task' } });
    fireEvent.click(button);
    
    expect(input.value).toBe('');
  });
});
