import { useReducer, useEffect, useCallback } from 'react';
import type { Task, TaskAction } from '../types/Task';

const STORAGE_KEY = 'taskflow-tasks';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'ADD_TASK':
      return [
        {
          id: generateId(),
          title: action.payload.title,
          completed: false,
          createdAt: Date.now(),
        },
        ...state,
      ];

    case 'TOGGLE_TASK':
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, completed: !task.completed }
          : task
      );

    case 'DELETE_TASK':
      return state.filter((task) => task.id !== action.payload.id);

    case 'EDIT_TASK':
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, title: action.payload.title }
          : task
      );

    case 'LOAD_TASKS':
      return action.payload;

    default:
      return state;
  }
}

function loadTasksFromStorage(): Task[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load tasks from storage:', error);
  }
  return [];
}

function saveTasksToStorage(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks to storage:', error);
  }
}

export function useTasks() {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const storedTasks = loadTasksFromStorage();
    if (storedTasks.length > 0) {
      dispatch({ type: 'LOAD_TASKS', payload: storedTasks });
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const addTask = useCallback((title: string) => {
    if (title.trim()) {
      dispatch({ type: 'ADD_TASK', payload: { title: title.trim() } });
    }
  }, []);

  const toggleTask = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: { id } });
  }, []);

  const deleteTask = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: { id } });
  }, []);

  const editTask = useCallback((id: string, title: string) => {
    if (title.trim()) {
      dispatch({ type: 'EDIT_TASK', payload: { id, title: title.trim() } });
    }
  }, []);

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return {
    tasks,
    activeTasks,
    completedTasks,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
  };
}

