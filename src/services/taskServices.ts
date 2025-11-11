import type { CreateTaskData, Task, UpdateTaskData } from '../types/task';
import { API_BASE_URL } from '../utils/constants';

class TaskService {


  async getAllTasks(): Promise<Task[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/getall`);
          console.log("response creating the task-------", response);
     



      if (!response.ok) {
        throw new Error(`Failed to fetch tasks: ${response.statusText}`);
      }
      const tasks = await response.json();
                console.log("response  the task-------", tasks);

      return Array.isArray(tasks) ? tasks : [];
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw new Error('Unable to connect to the server. Please make sure the backend is running.');
    }
  }

  async getTaskById(id: string): Promise<Task> {
    const response = await fetch(`${API_BASE_URL}/get/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch task');
    }
    return response.json();
  }

  async createTask(taskData: CreateTaskData): Promise<Task> {

    const response = await fetch(`${API_BASE_URL}/create`, {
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
    const response = await fetch(`${API_BASE_URL}/update/${taskData.id}`, {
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
    const response = await fetch(`${API_BASE_URL}/delete/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete task');
    }
  }
}

// Create a singleton instance
export const taskService = new TaskService();