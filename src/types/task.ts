export type TaskStatus = 'Todo' | 'Doing' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  _id: string;
  title: string;
  status: TaskStatus;
  assignee: string;
  priority: TaskPriority;
  dueDate: string;
  description: string;
}

export interface CreateTaskData {
  title: string;
  status: TaskStatus;
  assignee: string;
  priority: TaskPriority;
  dueDate: string;
  description: string;
}

export interface UpdateTaskData extends Partial<CreateTaskData> {
  id: string;
}

export interface TaskFilters {
  status: TaskStatus | 'All';
  assignee: string;
  search: string;
}

export type SortField = 'dueDate' | 'priority';
export type SortOrder = 'asc' | 'desc';