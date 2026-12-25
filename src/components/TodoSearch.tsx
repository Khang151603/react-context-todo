import { Button, Input } from 'antd'

type TodoSearchProps = {
  value: string
  onChange: (value: string) => void
  onSearch: (value: string) => void
}

export default function TodoSearch({ value, onChange, onSearch }: TodoSearchProps) {
  return (
    <div className="search-form">
      <Input
        aria-label="Search tasks"
        placeholder="Search tasks"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onPressEnter={() => onSearch(value)}
        allowClear
      />{' '}
      <Button onClick={() => onSearch(value)}>Search</Button>
    </div>
  )
}
