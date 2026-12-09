
import { useState, type FormEvent } from 'react'
import { useCreateTask } from '../hooks/useTasks'

function CreateTask() {
  const createTask = useCreateTask()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
    <div className="create-task">
      <div className="form-heading">
        <div className="form-icon">+</div>
        <div>
          <h2>Create New Task</h2>
          <p>Add a new task to your workspace.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label htmlFor="task-title">Task Title</label>
          <input
            id="task-title"
            type="text"
            placeholder="e.g. Complete project documentation"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="task-description">Description <span>(Optional)</span></label>
          <textarea
            id="task-description"
            placeholder="Add some details about your task..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
          />
        </div>

        <div className="form-group date-group">
          <label htmlFor="task-due-date">Due Date</label>
          <input
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="create-button"
          disabled={createTask.isPending}
        >
          {createTask.isPending ? 'Creating...' : '+ Create Task'}
        </button>
      </form>

      {createTask.isError && (
        <p className="form-error">
          Error: {createTask.error.message}
        </p>
      )}

      {createTask.isSuccess && (
        <p className="form-success">
          Task created successfully!
        </p>
      )}
    </div>
  )
}

export default CreateTask
