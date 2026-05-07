import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Button, TextInput, Stack, Group, Text, Paper, Checkbox, Skeleton} from '@mantine/core'
import { tasksQueryOptions } from './tasks-queries'
import { useCreateTask, useToggleTask, useDeleteTask} from './tasks-mutations'

export const Tasks = () => {
  const [input, setInput] = useState('')
  const { data, isLoading, isError, refetch } = useQuery(tasksQueryOptions)
  const createTask = useCreateTask()
  const toggleTask = useToggleTask()
  const deleteTask = useDeleteTask()

  if (isLoading)
    return (
      <Stack maw={500} mx="auto" mt="xl">
        {Array.from({ length: 3 }).map((_, i) => (
          <Paper key={String(i) + "empty"} p="sm" withBorder>
            <Group>
              <Skeleton height={20} circle />
              <Skeleton height={20} width="70%" />
            </Group>
          </Paper>
        ))}
      </Stack>
    )

  if (isError)
    return (
      <Stack align="center" mt="xl">
        <Text c="red">Failed to load tasks</Text>
        <Button onClick={() => refetch()}>Retry</Button>
      </Stack>
    )

  if (!data?.length)
    return (
      <Stack align="center" mt="xl">
        <Text c="dimmed">No tasks yet</Text>
      </Stack>
    )

  return (
    <Stack maw={500} mx="auto" mt="md">
      <Text fw={700} size="lg">
        Tasks
      </Text>
      <Group>
        <TextInput placeholder="New task..." value={input} onChange={e => setInput(e.currentTarget.value)} style={{ flex: 1 }}/>
        <Button
          onClick={() => {
            if (!input.trim()) return
            createTask.mutate(input)
            setInput('')
          }}
          loading={createTask.isPending}
        >
          Add
        </Button>
      </Group>
      <Stack>
        {data.map(task => (
          <Paper key={task.id} p="sm" withBorder>
            <Group justify="space-between">
              <Group>
                <Checkbox checked={task.completed} onChange={() => toggleTask.mutate(task)} size='md' label={task.title}/>
              </Group>
              <Button color="red" variant="light" size="xs" onClick={() => deleteTask.mutate(task.id)}>Delete</Button>
            </Group>
          </Paper>
        ))}
      </Stack>
      <Button variant="outline" color="orange" onClick={() => fetch('/api/toggle-failure', { method: 'POST' })}>Toggle Create Failure</Button>
    </Stack>
  )
}