import React, { useState, useEffect, useCallback } from 'react';
import './AddTask.css';

function AddTask({ onAddTask, loading }) {
  const [taskContent, setTaskContent] = useState('');
  const [error, setError] = useState('');

  // Clear error when input changes and is valid
  useEffect(() => {
    if (error && taskContent.trim() && taskContent.trim().length <= 200) {
      setError('');
    }
  }, [taskContent, error]);

  const validateInput = useCallback((content) => {
    const trimmed = content.trim();
    
    if (!trimmed) {
      return 'Task content cannot be empty';
    }

    if (trimmed.length > 200) {
      return 'Task content is too long (max 200 characters)';
    }

    // Check for only whitespace
    if (!trimmed.replace(/\s/g, '').length) {
      return 'Task content cannot be only spaces';
    }

    return null;
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    setError('');
    
    const validationError = validateInput(taskContent);
    if (validationError) {
      setError(validationError);
      return;
    }

    const trimmedContent = taskContent.trim();
    
    // Don't clear input immediately - wait for async operation
    // The parent component will handle success/error
    try {
      await onAddTask(trimmedContent);
      // Only clear input if task was added successfully
      setTaskContent('');
      setError('');
    } catch (error) {
      console.error('Error in handleSubmit:', error);
      setError('Failed to add task');
    }
  }, [taskContent, onAddTask, validateInput]);

  const handleInputChange = useCallback((e) => {
    const value = e.target.value;
    
    // Prevent input if exceeds max length
    if (value.length <= 200) {
      setTaskContent(value);
      // Clear error if input becomes valid
      if (error && value.trim() && value.trim().length <= 200) {
        setError('');
      }
    } else {
      setError('Task content is too long (max 200 characters)');
    }
  }, [error]);

  return (
    <div className="add-task">
      <form onSubmit={handleSubmit} noValidate>
        <div className="input-wrapper">
          <input
            type="text"
            value={taskContent}
            onChange={handleInputChange}
            placeholder="What needs to be done?"
            className={`task-input ${error ? 'error' : ''}`}
            disabled={loading}
            maxLength={200}
            aria-label="Task input"
            aria-invalid={!!error}
            aria-describedby={error ? 'task-error' : undefined}
          />
          {taskContent.length > 0 && (
            <span className="char-count">{taskContent.length}/200</span>
          )}
        </div>
        {error && (
          <div className="input-error" role="alert" id="task-error">
            {error}
          </div>
        )}
        <button
          type="submit"
          className="add-btn"
          disabled={loading || !taskContent.trim() || taskContent.trim().length === 0}
          aria-label="Add task"
        >
          {loading ? 'Adding...' : 'Add Task'}
        </button>
      </form>
    </div>
  );
}

export default AddTask;
