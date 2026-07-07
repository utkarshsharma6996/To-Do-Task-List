import { useState } from 'react'
import './App.css'
import todoIllustration from './assets/content/todo-illustration.svg'

function App() {
  const [taskText, setTaskText] = useState('')
  const [searchText, setSearchText] = useState('')
  const [tasks, setTasks] = useState([])

  const handleAddTask = (event) => {
    event.preventDefault()
    const trimmed = taskText.trim()
    if (!trimmed) {
      return
    }
    setTasks((currentTasks) => [
      { id: Date.now().toString(), text: trimmed, completed: false },
      ...currentTasks,
    ])
    setTaskText('')
  }

  const handleRemoveTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  const handleToggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const filteredTasks = tasks.filter((task) =>
    task.text.toLowerCase().includes(searchText.toLowerCase()),
  )

  return (
    <main className="todo-app">
      <header className="todo-header">
        <div className="todo-header-content">
          <div>
            <h1>Todo List</h1>
            <p>Add tasks, remove them, and search instantly.</p>
          </div>
          <img
            className="todo-illustration"
            src={todoIllustration}
            alt="Illustration of a completed todo checklist"
          />
        </div>
      </header>

      <form className="todo-form" onSubmit={handleAddTask}>
        <label className="todo-label" htmlFor="task-input">
          New task
        </label>
        <div className="todo-controls">
          <input
            id="task-input"
            className="todo-input"
            type="text"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            placeholder="Enter a new task"
            aria-label="Task description"
          />
          <button className="todo-button" type="submit">
            Add
          </button>
        </div>
      </form>

      <div className="todo-search-wrapper">
        <label className="todo-label" htmlFor="search-input">
          Search tasks
        </label>
        <input
          id="search-input"
          className="todo-search"
          type="search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search by task name"
          aria-label="Search tasks"
        />
      </div>

      <section className="todo-list-section">
        <div className="todo-status">
          <strong>{filteredTasks.length}</strong> of <strong>{tasks.length}</strong>{' '}
          tasks shown
        </div>

        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            {tasks.length === 0
              ? 'No tasks yet. Add one to get started.'
              : 'No matching tasks found.'}
          </div>
        ) : (
          <ul className="todo-list">
            {filteredTasks.map((task) => (
              <li key={task.id} className="todo-item">
                <label className="todo-item-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleTask(task.id)}
                  />
                  <span className={task.completed ? 'todo-completed' : ''}>
                    {task.text}
                  </span>
                </label>
                <button
                  type="button"
                  className="todo-remove"
                  onClick={() => handleRemoveTask(task.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
