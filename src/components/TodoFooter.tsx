import { Button } from 'antd'

type TodoFooterProps = {
  count: number
  onDeleteAll: () => void
}

export default function TodoFooter({ count, onDeleteAll }: TodoFooterProps) {
  if (count === 0) return null

  return (
    <footer className="list-footer">
      <Button danger type="primary" onClick={onDeleteAll}>
        Delete All
      </Button>
    </footer>
  )
}
