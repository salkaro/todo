import { Todo } from '@/types/todo';

const STORAGE_KEY = 'todos';

/**
 * Load todos from sessionStorage
 */
export const loadTodos = (): Todo[] => {
  if (typeof window === 'undefined') return [];

  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const todos = JSON.parse(stored) as Todo[];
    return todos.sort((a, b) => a.order - b.order);
  } catch (error) {
    console.error('Error loading todos:', error);
    return [];
  }
};

/**
 * Save todos to sessionStorage
 */
export const saveTodos = (todos: Todo[]): void => {
  if (typeof window === 'undefined') return;

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos:', error);
  }
};

/**
 * Generate a unique ID for a new todo
 */
export const generateId = (): string => {
  return `todo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
