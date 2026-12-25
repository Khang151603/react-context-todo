import { useState } from 'react'
import { Button, Input } from 'antd'

type TodoFormProps = {
  onAdd: (title: string) => void
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [newTodo, setNewTodo] = useState('')

  const handleSubmit = () => {
    const title = newTodo.trim()
    if (!title) return
    onAdd(title)
    setNewTodo('')
  }

  return (
    <div className="todo-form">
      <Input
        aria-label="New task"
        placeholder="Please enter todo"
        value={newTodo}
        onChange={(event) => setNewTodo(event.target.value)}
        onPressEnter={handleSubmit}
        maxLength={200}
      />{' '}
      <Button type="primary" disabled={!newTodo.trim()} onClick={handleSubmit}>
        Add
      </Button>
    </div>
  )
}
