
import { useState } from 'react'
import { useCreateTask } from '../hooks/useTasks'

function CreateTask() {
  const createTask = useCreateTask()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    createTask.mutate(
      {
        title,
        description,
        due_date: dueDate,
      },
      {
        onSuccess: () => {
          setTitle('')
          setDescription('')
          setDueDate('')
        },
      }
    )
  }

  return (
    <div>
      <h2>Create New Task</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <br /><br />

        <textarea
          placeholder="Task description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <br /><br />

        <label>Due Date:</label>
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          required
        />

        <br /><br />

        <button type="submit" disabled={createTask.isPending}>
          {createTask.isPending ? 'Creating...' : 'Create Task'}
        </button>
      </form>

      {createTask.isError && (
        <p>Error: {createTask.error.message}</p>
      )}

      {createTask.isSuccess && <p>Task created successfully!</p>}
    </div>
  )
}

export default CreateTask
