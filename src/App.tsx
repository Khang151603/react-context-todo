import { useState } from 'react'
import { TodoProvider } from './contexts/TodoContext'
import { useTodos } from './contexts/useTodos'
import TodoFooter from './components/TodoFooter'
import TodoForm from './components/TodoForm'
import TodoHeader from './components/TodoHeader'
import TodoList from './components/TodoList'
import TodoSearch from './components/TodoSearch'
import TodoTabs from './components/TodoTabs'

function App() {
  return (
    <TodoProvider>
      <TodoTracker />
    </TodoProvider>
  )
}

function TodoTracker() {
  const { todos, addTodo, toggleTodo, deleteTodo, deleteAllTodos } = useTodos()
  const [activeTab, setActiveTab] = useState('all')
  const [searchInput, setSearchInput] = useState('')
  const [appliedSearchQuery, setAppliedSearchQuery] = useState('')

  const normalizedSearchQuery = appliedSearchQuery.trim().toLocaleLowerCase()
  const visibleTodos = todos.filter((todo) => {
    const matchesActiveTab = activeTab === 'all' || todo.completed
    const matchesSearchQuery =
      activeTab !== 'completed' ||
      todo.title.toLocaleLowerCase().includes(normalizedSearchQuery)

    return matchesActiveTab && matchesSearchQuery
  })

  return (
    <main className="app-shell">
      <TodoHeader />
      <TodoTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        allContent={
          <>
            <TodoForm onAdd={addTodo} />
            <TodoList
              todos={visibleTodos}
              hasSearch={false}
              strikeCompleted
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
            <TodoFooter count={todos.length} onDeleteAll={deleteAllTodos} />
          </>
        }
        completedContent={
          <>
            <TodoSearch
              value={searchInput}
              onChange={setSearchInput}
              onSearch={setAppliedSearchQuery}
            />
            <TodoList
              todos={visibleTodos}
              hasSearch={Boolean(appliedSearchQuery.trim())}
              strikeCompleted={false}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
            <TodoFooter count={todos.length} onDeleteAll={deleteAllTodos} />
          </>
        }
      />
    </main>
  )
}

export default App
