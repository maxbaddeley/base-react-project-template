import { useMutation, useQueryClient, QueryClient } from '@tanstack/react-query'
import { notifications } from '@mantine/notifications'
import { TASKS_KEY, type Task } from './tasks-queries'

const getTasks = (qc: QueryClient) => qc.getQueryData<Task[]>(TASKS_KEY) ?? []

export const useCreateTask = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (title: string) => {
      const res = await fetch('/api/tasks', { method: 'POST', body: JSON.stringify({ title })})
      if (!res.ok) throw new Error('Create failed')
      return res.json()
    },

    onMutate: async (title) => {
      await qc.cancelQueries({ queryKey: TASKS_KEY })
      const prev = getTasks(qc)
      const optimistic: Task = { id: `temp-${Date.now()}`, title, completed: false, createdAt: String(new Date())}
      qc.setQueryData(TASKS_KEY, [...prev, optimistic])
      return { prev }
    },

    onError: (_err, _vars, ctx) => {
      qc.setQueryData(TASKS_KEY, ctx?.prev ?? [])
      notifications.show({ title: 'Create failed', message: 'Rolled back changes', color: 'red'})
    },

    onSuccess: () => {
      notifications.show({title: 'Task created', message: 'Saved successfully', color: 'green'})
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: TASKS_KEY })
    },
  })
}

export const useToggleTask = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (task: Task) => {
      const res = await fetch(`/api/tasks/${task.id}`, { method: 'PATCH'})
      if (!res.ok) throw new Error('Toggle failed')
      return res.json()
    },

    onMutate: async (task) => {
      await qc.cancelQueries({ queryKey: TASKS_KEY })
      const prev = getTasks(qc)
      qc.setQueryData(TASKS_KEY, prev.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t))
      return { prev }
    },

    onError: (_err, _vars, ctx) => {
      qc.setQueryData(TASKS_KEY, ctx?.prev ?? [])
      notifications.show({ title: 'Update failed', message: 'Reverted change', color: 'red'})
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: TASKS_KEY })
    },
  })
}

export const useDeleteTask = () => {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/tasks/${id}`, {method: 'DELETE'})
      if (!res.ok) throw new Error('Delete failed')
      return id
    },

    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: TASKS_KEY })
      const prev = getTasks(qc)
      qc.setQueryData(TASKS_KEY, prev.filter(t => t.id !== id))
      return { prev }
    },

    onError: (_err, _vars, ctx) => {
      qc.setQueryData(TASKS_KEY, ctx?.prev ?? [])
      notifications.show({title: 'Delete failed', message: 'Task restored', color: 'red'})
    },

    onSettled: () => {
      qc.invalidateQueries({ queryKey: TASKS_KEY })
    },
  })
}