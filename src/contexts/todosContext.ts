import { createContext } from 'react'

export type Todo = {
  id: number
  title: string
  completed: boolean
}

export type TodoContextValue = {
  todos: Todo[]
  addTodo: (title: string) => void
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
  deleteAllTodos: () => void
}

export const TodoContext = createContext<TodoContextValue | null>(null)
