
import type { Task, CreateTaskData, TaskStatus } from '../types/task'

const API_URL = 'http://127.0.0.1:8000/api/tasks/'

// Fetch all tasks
export async function getTasks(): Promise<Task[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch tasks')
  }

  return response.json()
}

// Create a new task
export async function createTask(data: CreateTaskData): Promise<Task> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to create task')
  }

  return response.json()
}

// Update task status
export async function updateTaskStatus(
  id: number,
  status: TaskStatus
): Promise<Task> {
  const response = await fetch(`${API_URL}${id}/`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  })

  if (!response.ok) {
    throw new Error('Failed to update task')
  }

  return response.json()
}

// Delete a task
export async function deleteTask(id: number): Promise<void> {
  const response = await fetch(`${API_URL}${id}/`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Failed to delete task')
  }
}
