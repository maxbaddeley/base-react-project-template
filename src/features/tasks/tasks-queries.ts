import { queryOptions } from '@tanstack/react-query'

export type Task = {
  id: string        // uuid
  title: string     // 1–120 chars
  completed: boolean
  createdAt: string // ISO timestamp
}

export const TASKS_KEY = ['tasks']

const fetchTasks = async (): Promise<Task[]> => {
  const res = await fetch('/api/tasks')
  if (!res.ok) throw new Error('Failed to fetch tasks')
  return res.json()
}

export const tasksQueryOptions = queryOptions({queryKey: TASKS_KEY, queryFn: fetchTasks})