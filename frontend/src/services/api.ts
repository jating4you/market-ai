export interface Task {
  id?: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt?: string;
}

const API_BASE_URL = 'http://localhost:8081/api/tasks';

let authToken: string | null = null;

/**
 * Configure the active JWT bearer token for API calls
 */
export const setAuthToken = (token: string | null) => {
  authToken = token;
};

/**
 * Utility to generate request headers with Authorization token if available
 */
const getHeaders = (extraHeaders: Record<string, string> = {}): Record<string, string> => {
  const headers: Record<string, string> = { ...extraHeaders };
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  return headers;
};

export const taskApi = {
  /**
   * Fetch all tasks from the Spring Boot backend
   */
  async getAllTasks(): Promise<Task[]> {
    const response = await fetch(API_BASE_URL, {
      headers: getHeaders()
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch tasks: ${response.statusText}`);
    }
    return response.json();
  },

  /**
   * Get a single task by ID
   */
  async getTaskById(id: number): Promise<Task> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      headers: getHeaders()
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch task: ${response.statusText}`);
    }
    return response.json();
  },

  /**
   * Create a new task
   */
  async createTask(task: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: getHeaders({
        'Content-Type': 'application/json',
      }),
      body: JSON.stringify(task),
    });
    if (!response.ok) {
      throw new Error(`Failed to create task: ${response.statusText}`);
    }
    return response.json();
  },

  /**
   * Update task details completely
   */
  async updateTask(id: number, task: Task): Promise<Task> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: getHeaders({
        'Content-Type': 'application/json',
      }),
      body: JSON.stringify(task),
    });
    if (!response.ok) {
      throw new Error(`Failed to update task: ${response.statusText}`);
    }
    return response.json();
  },

  /**
   * Toggle completed status of a task via PATCH
   */
  async toggleTaskStatus(id: number): Promise<Task> {
    const response = await fetch(`${API_BASE_URL}/${id}/toggle`, {
      method: 'PATCH',
      headers: getHeaders()
    });
    if (!response.ok) {
      throw new Error(`Failed to toggle task status: ${response.statusText}`);
    }
    return response.json();
  },

  /**
   * Delete a task
   */
  async deleteTask(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!response.ok) {
      throw new Error(`Failed to delete task: ${response.statusText}`);
    }
  }
};
