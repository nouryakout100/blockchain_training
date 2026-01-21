import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskFilter from '../TaskFilter';

describe('TaskFilter Component', () => {
  const mockOnFilterChange = jest.fn();

  beforeEach(() => {
    mockOnFilterChange.mockClear();
  });

  test('renders all filter buttons', () => {
    render(<TaskFilter filter="all" onFilterChange={mockOnFilterChange} />);
    
    expect(screen.getByRole('button', { name: /all/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /active/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /completed/i })).toBeInTheDocument();
  });

  test('highlights active filter', () => {
    render(<TaskFilter filter="active" onFilterChange={mockOnFilterChange} />);
    
    const activeButton = screen.getByRole('button', { name: /active/i });
    expect(activeButton).toHaveClass('active');
  });

  test('calls onFilterChange when filter button is clicked', () => {
    render(<TaskFilter filter="all" onFilterChange={mockOnFilterChange} />);
    
    const completedButton = screen.getByRole('button', { name: /completed/i });
    fireEvent.click(completedButton);
    
    expect(mockOnFilterChange).toHaveBeenCalledWith('completed');
  });

  test('all buttons are clickable', () => {
    render(<TaskFilter filter="all" onFilterChange={mockOnFilterChange} />);
    
    fireEvent.click(screen.getByRole('button', { name: /all/i }));
    expect(mockOnFilterChange).toHaveBeenCalledWith('all');
    
    fireEvent.click(screen.getByRole('button', { name: /active/i }));
    expect(mockOnFilterChange).toHaveBeenCalledWith('active');
    
    fireEvent.click(screen.getByRole('button', { name: /completed/i }));
    expect(mockOnFilterChange).toHaveBeenCalledWith('completed');
  });
});
