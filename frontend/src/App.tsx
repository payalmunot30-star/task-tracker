
import TaskList from './components/TaskList'
import CreateTask from './components/CreateTask'

function App() {
  return (
    <div>
      <h1>Task Tracker</h1>
      <p>Manage your daily tasks efficiently.</p>

      <CreateTask />

      <hr />

      <TaskList />
    </div>
  )
}

export default App
