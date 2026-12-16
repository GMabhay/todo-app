import { useState, useEffect, useCallback, useMemo } from 'react';
import { todoService } from '@/services/todoService';
import { loggerService } from '@/services/loggerService';

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await todoService.getAll({ _limit: 8 });

    if (fetchError) {
      setTodos([]);
      setError(fetchError);
    } else if (!Array.isArray(data)) {
      setTodos([]);
      setError('Expected an array of todos');
    } else {
      setTodos(data);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (title) => {
    setError(null);
    const { data, error: createError } = await todoService.create({
      title,
      completed: false,
      userId: 1,
    });

    if (createError) {
      setError(createError);
      return false;
    }

    const newTodo = { ...data, id: Date.now(), title, completed: false };
    setTodos((prev) => [newTodo, ...prev]);
    loggerService.info('Todo created', newTodo);
    return true;
  };

  const toggleTodo = async (todo) => {
    setError(null);
    const updatedStatus = !todo.completed;
    const { error: updateError } = await todoService.update(todo.id, {
      completed: updatedStatus,
    });

    if (updateError) {
      setError(updateError);
      return;
    }

    setTodos((prev) =>
      prev.map((item) =>
        item.id === todo.id ? { ...item, completed: updatedStatus } : item
      )
    );
  };

  const deleteTodo = async (id) => {
    setError(null);
    const { error: deleteError } = await todoService.remove(id);

    if (deleteError) {
      setError(deleteError);
      return;
    }

    setTodos((prev) => prev.filter((item) => item.id !== id));
    loggerService.info('Todo deleted', { id });
  };

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remainingCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  return {
    todos: filteredTodos,
    remainingCount,
    filter,
    setFilter,
    loading,
    error,
    reload: fetchTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
  };
}