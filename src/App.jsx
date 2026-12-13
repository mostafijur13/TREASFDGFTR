import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskItem from './components/TaskItem.jsx'
import useLocalStorage from './useLocalStorage.js'

const starterTasks = [
  { id: '1', title: 'Learn React components', done: true },
  { id: '2', title: 'Practice useState', done: false },
  { id: '3', title: 'Build my own project', done: false },
]

const filters = {
  All: () => true,
  Active: (task) => !task.done,
  Done: (task) => task.done,
}

export default function App() {
  const [tasks, setTasks] = useLocalStorage('demo.tasks', starterTasks)
  const [dark, setDark] = useLocalStorage('demo.dark', false)
  const [filter, setFilter] = useState('All')

  const visible = tasks.filter(filters[filter])
  const doneCount = tasks.filter(filters.Done).length
  const percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0

  const addTask = (title) =>
    setTasks([...tasks, { id: String(Date.now()), title, done: false }])
  const toggleTask = (id) =>
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  const deleteTask = (id) => setTasks(tasks.filter((task) => task.id !== id))
  const clearDone = () => setTasks(tasks.filter(filters.Active))

  return (
    <div className={dark ? 'page dark' : 'page'}>
      <main className="card">
        <header>
          <h1>Task Tracker</h1>
          <button className="ghost" onClick={() => setDark(!dark)}>
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </header>

        <p className="summary">{doneCount} of {tasks.length} done ({percent}%)</p>
        <progress value={percent} max="100" />

        <TaskForm onAdd={addTask} />

        <nav>
          {Object.keys(filters).map((name) => (
            <button
              key={name}
              className={name === filter ? 'tab selected' : 'tab'}
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </nav>

        {visible.length === 0 ? (
          <p className="empty">Nothing here yet.</p>
        ) : (
          <ul>
            {visible.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
            ))}
          </ul>
        )}

        {doneCount > 0 && (
          <button className="ghost" onClick={clearDone}>Clear completed</button>
        )}
      </main>
    </div>
  )
}
