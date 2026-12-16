import { Button } from '@/components/Button';
import { capitalize } from '@/utils/formatters';

export function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        padding: '12px',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        backgroundColor: todo.completed ? '#f9fafb' : '#ffffff',
      }}
    >
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flex: 1,
          cursor: 'pointer',
        }}
      >
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />
        <span
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? '#9ca3af' : '#111827',
          }}
        >
          {capitalize(todo.title)}
        </span>
      </label>

      <Button
        variant="danger"
        onClick={() => onDelete(todo.id)}
        style={{ padding: '6px 10px', fontSize: '13px' }}
      >
        Delete
      </Button>
    </div>
  );
}