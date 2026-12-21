import { useEffect, useState } from 'react';

const KEY = 'daymark.todos';

const load = () => {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

export default function useTodos() {
  const [todos, setTodos] = useState(load);
  const [trash, setTrash] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(todos));
    } catch {}
  }, [todos]);

  const add = (text, priority, due) =>
    setTodos((list) => [{ id: Date.now().toString(36), text, priority, due, done: false }, ...list]);

  const update = (id, patch) =>
    setTodos((list) => list.map((t) => (t.id === id ? { ...t, ...patch } : t)));

  const removeWhere = (match) => {
    setTrash(todos);
    setTodos(todos.filter((t) => !match(t)));
  };

  const undo = () => {
    const restored = trash.filter((t) => !todos.some((x) => x.id === t.id));
    setTodos([...todos, ...restored]);
    setTrash(null);
  };

  return { todos, trash, add, update, removeWhere, undo };
}
