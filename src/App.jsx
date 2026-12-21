import { useState } from 'react';
import useTodos from './hooks/useTodos.js';
import TodoItem from './components/TodoItem.jsx';
import Icon from './components/Icon.jsx';

const filters = {
  All: () => true,
  Active: (t) => !t.done,
  Done: (t) => t.done,
};

export default function App() {
  const { todos, trash, add, update, removeWhere, undo } = useTodos();
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [due, setDue] = useState('');
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const done = todos.filter((t) => t.done).length;
  const percent = todos.length ? Math.round((done / todos.length) * 100) : 0;
  const visible = todos.filter(
    (t) => filters[filter](t) && t.text.toLowerCase().includes(query.toLowerCase())
  );

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    add(text.trim(), priority, due);
    setText('');
    setDue('');
  };

  return (
    <main className="app">
      <header className="hero" style={{ '--fill': `${percent}%` }}>
        <h1>{new Date().toLocaleDateString('en-GB', { weekday: 'long' })}</h1>
        <p>{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</p>
        <p className="hero__count">{done} of {todos.length} done ({percent}%)</p>
      </header>

      <form className="composer" onSubmit={submit}>
        <input className="composer__text" value={text} onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?" aria-label="New task" />
        <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Priority">
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <input type="date" value={due} onChange={(e) => setDue(e.target.value)} aria-label="Due date" />
        <button type="submit"><Icon name="plus" /> Add task</button>
      </form>

      <nav className="toolbar">
        {Object.keys(filters).map((name) => (
          <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
        ))}
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search" aria-label="Search tasks" />
      </nav>

      <ul className="list">
        {visible.map((t) => (
          <TodoItem key={t.id} todo={t} onUpdate={update}
            onRemove={(id) => removeWhere((x) => x.id === id)} />
        ))}
      </ul>

      {!visible.length && (
        <p className="empty">{todos.length ? 'No tasks match. Change the filter or search.' : 'Nothing yet. Add your first task above.'}</p>
      )}

      <footer>
        {trash && <button onClick={undo}>Undo delete</button>}
        {done > 0 && <button onClick={() => removeWhere((t) => t.done)}>Clear done</button>}
      </footer>
    </main>
  );
}
