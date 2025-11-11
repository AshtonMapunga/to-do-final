import type { CreateTaskData, Task, UpdateTaskData } from '../types/task';
import { API_BASE_URL } from '../utils/constants';

class TaskService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = `${API_BASE_URL}/task`;
  }

  async getAllTasks(): Promise<Task[]> {
    try {
      const response = await fetch(`${this.baseUrl}/getall`);
          console.log("response creating the task-------", response);

      if (!response.ok) {
        throw new Error(`Failed to fetch tasks: ${response.statusText}`);
      }
      const tasks = await response.json();
      return Array.isArray(tasks) ? tasks : [];
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw new Error('Unable to connect to the server. Please make sure the backend is running.');
    }
  }

  async getTaskById(id: string): Promise<Task> {
    const response = await fetch(`${this.baseUrl}/get/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch task');
    }
    return response.json();
  }

  async createTask(taskData: CreateTaskData): Promise<Task> {
        console.log("response creating the task-------", this.baseUrl);

    const response = await fetch(`http://localhost:4071/task/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    console.log("response creating the task-------", response);
    
    if (!response.ok) {
      throw new Error('Failed to create task');
    }
    return response.json();
  }

  async updateTask(taskData: UpdateTaskData): Promise<Task> {
    const response = await fetch(`${this.baseUrl}/update/${taskData.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(taskData),
    });
    if (!response.ok) {
      throw new Error('Failed to update task');
    }
    return response.json();
  }

  async deleteTask(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/delete/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete task');
    }
  }
}

// Create a singleton instance
export const taskService = new TaskService();