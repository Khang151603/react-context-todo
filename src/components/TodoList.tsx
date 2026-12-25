import type { Todo } from '../contexts/todosContext'
import TodoItem from './TodoItem'

type TodoListProps = {
  todos: Todo[]
  hasSearch: boolean
  strikeCompleted: boolean
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export default function TodoList({
  todos,
  hasSearch,
  strikeCompleted,
  onToggle,
  onDelete,
}: TodoListProps) {
  return (
    <ul className="todo-list">
      {todos.length === 0 ? (
        <li>{hasSearch ? 'No matching tasks' : 'No tasks yet'}</li>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            strikeCompleted={strikeCompleted}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}
    </ul>
  )
}
