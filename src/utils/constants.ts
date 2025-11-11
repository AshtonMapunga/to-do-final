import type { TaskPriority, TaskStatus } from "../types/task";

export const API_BASE_URL = 'http://localhost:4071/task';

export const STATUS_OPTIONS: { value: TaskStatus | 'All'; label: string }[] = [
  { value: 'All', label: 'All Status' },
  { value: 'Todo', label: 'Todo' },
  { value: 'Doing', label: 'Doing' },
  { value: 'Done', label: 'Done' },
];

export const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = [
  { value: 'High', label: 'High' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Low', label: 'Low' },
];

export const SORT_OPTIONS = [
  { value: 'dueDate-asc', label: 'Due Date (Ascending)' },
  { value: 'dueDate-desc', label: 'Due Date (Descending)' },
  { value: 'priority-asc', label: 'Priority (Low to High)' },
  { value: 'priority-desc', label: 'Priority (High to Low)' },
];