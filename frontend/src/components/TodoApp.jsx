import React, { useEffect, useState } from 'react'
import { API_BASE } from '../api'

const API = `${API_BASE}/api/todos`;

export default function TodoApp() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => { fetchTodos() }, [])

  async function fetchTodos() {
    setLoading(true)
    try {
      const res = await fetch(API)
      const data = await res.json()
      setTodos(data)
    } catch (err) {
      console.error(err)
    } finally { setLoading(false) }
  }

  async function addTodo(e) {
    e.preventDefault()
    if (!text.trim()) return
    const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) })
    const data = await res.json()
    setTodos(prev => [data, ...prev])
    setText('')
  }

  async function toggleTodo(id, completed) {
    const res = await fetch(`${API}/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ completed: !completed }) })
    const updated = await res.json()
    setTodos(prev => prev.map(t => t._id === updated._id ? updated : t))
  }

  async function deleteTodo(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    setTodos(prev => prev.filter(t => t._id !== id))
  }

  return (
    <div className="todo-app">
      <form onSubmit={addTodo} className="todo-form">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="New todo" />
        <button type="submit">Add</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo._id} className={todo.completed ? 'completed' : ''}>
              <label>
                <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo._id, todo.completed)} />
                <span>{todo.text}</span>
              </label>
              <button className="del" onClick={() => deleteTodo(todo._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
