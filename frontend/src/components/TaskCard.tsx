import React from 'react';
import { Trash2, Calendar, Lock } from 'lucide-react';
import { Task } from '../services/api';

interface TaskCardProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  disabled?: boolean;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onDelete, disabled = false }) => {
  const formattedDate = task.createdAt 
    ? new Date(task.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : '';

  return (
    <div className={`glass-card task-card ${task.completed ? 'completed' : ''}`} style={{ opacity: disabled ? 0.8 : 1 }}>
      <div className="task-checkbox-wrapper">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => task.id && !disabled && onToggle(task.id)}
          className="task-checkbox"
          id={`task-check-${task.id}`}
          disabled={disabled}
        />
      </div>

      <div className="task-content">
        <label 
          htmlFor={`task-check-${task.id}`}
          className="task-title"
          style={{ cursor: disabled ? 'not-allowed' : 'pointer', display: 'block' }}
        >
          {task.title}
        </label>
        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
          {formattedDate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>
              <Calendar size={12} />
              <span>{formattedDate}</span>
            </div>
          )}
          {disabled && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'hsl(var(--accent-secondary))', fontWeight: 600 }}>
              <Lock size={10} />
              <span>Read-only</span>
            </div>
          )}
        </div>
      </div>

      {!disabled && (
        <button
          onClick={() => task.id && onDelete(task.id)}
          className="btn-danger-ghost"
          title="Delete Node"
          aria-label="Delete task"
          style={{ border: 'none', cursor: 'pointer' }}
        >
          <Trash2 size={16} />
        </button>
      )}
    </div>
  );
};
