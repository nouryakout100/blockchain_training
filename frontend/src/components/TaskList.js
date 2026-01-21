import React from 'react';
import './TaskList.css';

function TaskList({ tasks, onToggleTask, loading }) {
  // Handle empty tasks array
  if (!tasks || tasks.length === 0) {
    return (
      <div className="task-list">
        <div className="empty-state">
          <p>No tasks yet. Add your first task above.</p>
        </div>
      </div>
    );
  }

  // Validate tasks data
  const validTasks = tasks.filter(task => 
    task && 
    typeof task.id === 'number' && 
    task.id > 0 &&
    typeof task.content === 'string' &&
    typeof task.completed === 'boolean'
  );

  if (validTasks.length === 0) {
    return (
      <div className="task-list">
        <div className="empty-state">
          <p>No valid tasks found.</p>
        </div>
      </div>
    );
  }

  const handleToggle = (taskId) => {
    if (!taskId || typeof taskId !== 'number' || taskId <= 0) {
      console.error('Invalid task ID:', taskId);
      return;
    }
    
    if (loading) {
      return; // Prevent toggling while loading
    }
    
    try {
      onToggleTask(taskId);
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };


  return (
    <div className="task-list">
      <div className="tasks-container">
        {validTasks.map((task) => {
          // Additional safety checks
          const taskId = Number(task.id);
          const taskContent = String(task.content || '');
          const isCompleted = Boolean(task.completed);
          
          if (!taskId || taskId <= 0 || !taskContent) {
            return null; // Skip invalid tasks
          }

          return (
            <div
              key={taskId}
              className={`task-item ${isCompleted ? 'completed' : ''}`}
            >
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={isCompleted}
                  onChange={() => handleToggle(taskId)}
                  disabled={loading}
                  className="task-checkbox"
                  aria-label={`Mark task "${taskContent.substring(0, 30)}..." as ${isCompleted ? 'incomplete' : 'complete'}`}
                />
                <div className="task-details">
                  <p className="task-text" title={taskContent}>
                    {taskContent || 'Untitled task'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TaskList;
