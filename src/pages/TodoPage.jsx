import { useState } from 'react';
import { env } from '@/config/env';
import { authService } from '@/services/authService';
import { Button } from '@/components/Button';
import { useTodos, TodoForm, TodoFilter, TodoItem } from '@/features/todos';

export function TodoPage() {
  const [currentUser, setCurrentUser] = useState(() => authService.getCurrentUser());
  const {
    todos,
    remainingCount,
    filter,
    setFilter,
    loading,
    error,
    reload,
    addTodo,
    toggleTodo,
    deleteTodo,
  } = useTodos();

  const handleLogin = async () => {
    const user = await authService.login('demo@example.com');
    setCurrentUser(user);
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
  };

  return (
    <main style={{ maxWidth: '640px', margin: '40px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ margin: 0 }}>Todo List</h2>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {env.enableMockAuth &&
            (currentUser ? (
              <>
                <span style={{ fontSize: '14px' }}>Hi, {currentUser.name}</span>
                <Button variant="secondary" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <Button onClick={handleLogin}>Mock Login</Button>
            ))}
          <Button variant="secondary" onClick={reload}>Reload</Button>
        </div>
      </header>

      <TodoForm onAddTodo={addTodo} />

      <TodoFilter
        currentFilter={filter}
        onChangeFilter={setFilter}
        remainingCount={remainingCount}
      />

      {loading && <p>Loading tasks...</p>}
      {error && <p style={{ color: '#dc2626' }}>Error: {error}</p>}
      {!loading && todos.length === 0 && (
        <p style={{ color: '#6b7280' }}>No tasks match this filter.</p>
      )}

      <div style={{ display: 'grid', gap: '10px' }}>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </div>
    </main>
  );
}