import React from 'react';
import './TaskFilter.css';

function TaskFilter({ filter, onFilterChange }) {
  return (
    <div className="task-filter">
      <button
        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        onClick={() => onFilterChange('all')}
        aria-label="Show all tasks"
      >
        All
      </button>
      <button
        className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        onClick={() => onFilterChange('active')}
        aria-label="Show active tasks"
      >
        Active
      </button>
      <button
        className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        onClick={() => onFilterChange('completed')}
        aria-label="Show completed tasks"
      >
        Completed
      </button>
    </div>
  );
}

export default TaskFilter;
