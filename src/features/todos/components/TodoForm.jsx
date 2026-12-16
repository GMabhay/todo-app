import { useForm } from 'react-hook-form';
import { Button } from '@/components/Button';

export function TodoForm({ onAddTodo }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { title: '' },
  });

  const onSubmit = async (values) => {
    const created = await onAddTodo(values.title.trim());
    if (created) {
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: '16px' }} noValidate>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <input
            placeholder="Add a new task..."
            style={{
              padding: '9px 12px',
              width: '100%',
              boxSizing: 'border-box',
              borderRadius: '6px',
              border: errors.title ? '1px solid #dc2626' : '1px solid #d1d5db',
            }}
            {...register('title', {
              required: 'Task title is required',
              validate: (value) =>
                value.trim().length >= 3 || 'Task must be at least 3 characters',
            })}
          />
          {errors.title && (
            <p style={{ color: '#dc2626', fontSize: '12px', margin: '4px 0 0' }}>
              {errors.title.message}
            </p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add'}
        </Button>
      </div>
    </form>
  );
}