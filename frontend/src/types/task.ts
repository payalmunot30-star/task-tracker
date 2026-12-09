
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE'

export interface Task {
  id: number
  title: string
  description?: string
  status: TaskStatus
  due_date: string
  created_at: string
}

export interface CreateTaskData {
  title: string
  description?: string
  due_date: string
}
