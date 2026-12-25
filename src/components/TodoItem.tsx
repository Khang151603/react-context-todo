import { DeleteOutlined } from '@ant-design/icons'
import { Button, Checkbox } from 'antd'
import type { Todo } from '../contexts/todosContext'

type TodoItemProps = {
  todo: Todo
  strikeCompleted: boolean
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export default function TodoItem({
  todo,
  strikeCompleted,
  onToggle,
  onDelete,
}: TodoItemProps) {
  return (
    <li className="todo-item">
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark ${todo.title} as ${todo.completed ? 'incomplete' : 'complete'}`}
      />{' '}
      <span className="todo-title">
        {strikeCompleted && todo.completed ? <s>{todo.title}</s> : todo.title}
      </span>
      <Button
        type="text"
        danger
        icon={<DeleteOutlined />}
        aria-label={`Delete ${todo.title}`}
        onClick={() => onDelete(todo.id)}
      />
    </li>
  )
}
