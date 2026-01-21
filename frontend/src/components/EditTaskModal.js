import React, { useState, useEffect } from 'react';
import './EditTaskModal.css';

function EditTaskModal({ task, onSave, onClose, loading }) {
  const [content, setContent] = useState(task?.content || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setContent(task.content || '');
      setError('');
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmed = content.trim();
    
    if (!trimmed) {
      setError('Task content cannot be empty');
      return;
    }

    if (trimmed.length > 200) {
      setError('Task content is too long (max 200 characters)');
      return;
    }

    if (trimmed === task.content) {
      onClose();
      return;
    }

    onSave(task.id, trimmed);
  };

  if (!task) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Edit Task</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <input
              type="text"
              value={content}
              onChange={(e) => {
                const value = e.target.value;
                if (value.length <= 200) {
                  setContent(value);
                  setError('');
                } else {
                  setError('Task content is too long (max 200 characters)');
                }
              }}
              placeholder="Task content"
              className={`modal-input ${error ? 'error' : ''}`}
              disabled={loading}
              maxLength={200}
              autoFocus
            />
            {error && (
              <div className="modal-error" role="alert">
                {error}
              </div>
            )}
            <div className="char-count">{content.length}/200</div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="modal-btn cancel"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="modal-btn save"
              disabled={loading || !content.trim() || content.trim() === task.content}
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTaskModal;
