import { useState, type ReactNode } from 'react'
import { TodoContext, type Todo } from './todosContext'

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([])

  const addTodo = (title: string) => {
    setTodos((currentTodos) => {
      let id = Date.now()
      while (currentTodos.some((todo) => todo.id === id)) id += 1
      return [...currentTodos, { id, title, completed: false }]
    })
  }

  const toggleTodo = (id: number) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const deleteTodo = (id: number) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  const deleteAllTodos = () => setTodos([])

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo, deleteAllTodos }}>
      {children}
    </TodoContext.Provider>
  )
}
