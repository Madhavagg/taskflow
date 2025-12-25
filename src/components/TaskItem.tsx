import { useState, useRef, useEffect } from 'react';
import type { Task } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [isDeleting, setIsDeleting] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleToggle = () => {
    if (!task.completed) {
      setJustCompleted(true);
      setTimeout(() => setJustCompleted(false), 300);
    }
    onToggle(task.id);
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(task.id);
    }, 250);
  };

  const handleEditSubmit = () => {
    if (editValue.trim() && editValue !== task.title) {
      onEdit(task.id, editValue);
    } else {
      setEditValue(task.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      setEditValue(task.title);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`
        group flex items-center gap-4 
        bg-slate-deep/40 hover:bg-slate-deep/60
        backdrop-blur-sm rounded-xl
        px-5 py-4 transition-all duration-200
        border border-transparent hover:border-violet-glow/20
        ${isDeleting ? 'task-exit' : 'task-enter'}
      `}
      style={{ animationDelay: '0ms' }}
    >
      {/* Checkbox */}
      <button
        onClick={handleToggle}
        className={`
          relative w-6 h-6 rounded-full border-2
          transition-all duration-200 flex-shrink-0
          flex items-center justify-center
          ${task.completed 
            ? 'bg-emerald-success border-emerald-success' 
            : 'border-text-muted hover:border-violet-glow'
          }
        `}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {task.completed && (
          <svg
            className={`w-3.5 h-3.5 text-white ${justCompleted ? 'checkmark-animate' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Task title / Edit input */}
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleEditSubmit}
          onKeyDown={handleKeyDown}
          className="
            flex-1 bg-obsidian/50 rounded-lg px-3 py-2
            text-text-primary outline-none
            border-2 border-violet-glow
            text-base font-medium
          "
        />
      ) : (
        <span
          onDoubleClick={() => !task.completed && setIsEditing(true)}
          className={`
            flex-1 text-base font-medium cursor-default
            transition-all duration-300
            ${task.completed 
              ? 'text-text-muted line-through opacity-60' 
              : 'text-text-primary'
            }
          `}
          title="Double-click to edit"
        >
          {task.title}
        </span>
      )}

      {/* Action buttons */}
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {!task.completed && !isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="
              p-2 rounded-lg text-text-muted 
              hover:text-violet-bright hover:bg-violet-glow/10
              transition-colors duration-150
            "
            aria-label="Edit task"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        )}
        
        <button
          onClick={handleDelete}
          className="
            p-2 rounded-lg text-text-muted 
            hover:text-rose-danger hover:bg-rose-danger/10
            transition-colors duration-150
          "
          aria-label="Delete task"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}

