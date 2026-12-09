

import TaskList from './components/TaskList'
import CreateTask from './components/CreateTask'

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">T</div>
          <span>TaskFlow</span>
        </div>
        <span className="topbar-label">Task Management</span>
      </header>

      <main className="dashboard">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Task Tracker</h1>
            <p className="subtitle">
              Organize your work and stay on top of your daily tasks.
            </p>
          </div>
        </section>

        <section className="create-section">
          <CreateTask />
        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">STAY ORGANIZED</p>
              <h2>My Tasks</h2>
            </div>
          </div>

          <TaskList />
        </section>
      </main>

      <footer className="footer">
        TaskFlow · Stay focused, get things done.
      </footer>
    </div>
  )
}

export default App
