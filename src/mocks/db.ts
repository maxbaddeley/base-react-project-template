export type Task = {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

let tasks: Task[] = [
  { id: '1', title: 'First task', completed: false, createdAt: '2025-12-22' },
  { id: '2', title: 'Second task', completed: true, createdAt: '2025-12-23' },
  { id: '3', title: 'Third task', completed: false, createdAt: '2025-12-24' }
]

let failCreate = false

export const db = {
  getTasks: () => tasks,

  createTask: (title: string) => {
    if (failCreate) throw new Error('Create failed')
    const newTask: Task = { id: crypto.randomUUID(), title, completed: false, createdAt: new Date().toISOString()}
    tasks.push(newTask)
    return newTask
  },

  toggleTask: (id: string) => {
    const task = tasks.find(t => t.id === id)
    if (!task) return null
    task.completed = !task.completed
    return task
  },

  deleteTask: (id: string) => {
    tasks = tasks.filter(t => t.id !== id)
  },

  setFailCreate: (value: boolean) => {
    failCreate = value
  },
}