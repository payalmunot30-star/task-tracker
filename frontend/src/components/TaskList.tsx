
import { useTasks, useUpdateTaskStatus, useDeleteTask } from '../hooks/useTasks'
import type { TaskStatus } from '../types/task'

function TaskList() {
  const { data: tasks, isLoading, isError, error } = useTasks()

  const updateStatus = useUpdateTaskStatus()
  const deleteTask = useDeleteTask()

  if (isLoading) {
    return <p>Loading tasks...</p>
  }

  if (isError) {
    return <p>Error: {error.message}</p>
  }

  if (!tasks || tasks.length === 0) {
    return <p>No tasks available. Create your first task!</p>
  }

  function handleStatusChange(id: number, status: TaskStatus) {
    updateStatus.mutate({ id, status })
  }

  function handleDelete(id: number) {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask.mutate(id)
    }
  }

  return (
    <div>
      <h2>My Tasks</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p>Due Date: {task.due_date}</p>

          <label>Status: </label>

          <select
            value={task.status}
            onChange={(event) =>
              handleStatusChange(
                task.id,
                event.target.value as TaskStatus
              )
            }
          >
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>

          <button onClick={() => handleDelete(task.id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  )
}

export default TaskList
