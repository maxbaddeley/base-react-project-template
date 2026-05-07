import { http, HttpResponse } from 'msw'
import { db } from './db'
import { delay } from '@/utils/delay'

export const handlers = [
  http.get('/api/tasks', async () => {
    await delay(500)
    return HttpResponse.json(db.getTasks())
  }),

  http.post('/api/tasks', async ({ request }) => {
    await delay(400)

    try {
      const { title } = (await request.json()) as { title: string }
      const task = db.createTask(title)
      return HttpResponse.json(task)
    } catch {
      return new HttpResponse(null, { status: 500 })
    }
  }),

  http.patch('/api/tasks/:id', async ({ params }) => {
    await delay(200)

    const task = db.toggleTask(params.id as string)
    if (!task) return new HttpResponse(null, { status: 404 })

    return HttpResponse.json(task)
  }),

  http.delete('/api/tasks/:id', async ({ params }) => {
    await delay(200)

    db.deleteTask(params.id as string)
    return HttpResponse.json({ success: true })
  }),

  http.post('/api/toggle-failure', () => {
    db.setFailCreate(true)
    return HttpResponse.json({ ok: true })
  }),
]