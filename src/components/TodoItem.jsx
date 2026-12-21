import { useState } from 'react';
import Icon from './Icon.jsx';

const today = () => new Date().toLocaleDateString('en-CA');

export default function TodoItem({ todo, onUpdate, onRemove }) {
  const [draft, setDraft] = useState(null);
  const late = todo.due && !todo.done && todo.due < today();

  const save = (e) => {
    e.preventDefault();
    if (draft.trim()) onUpdate(todo.id, { text: draft.trim() });
    setDraft(null);
  };

  return (
    <li className={`item item--${todo.priority}${todo.done ? ' is-done' : ''}`}>
      <button className="item__check" aria-pressed={todo.done} aria-label={`Done: ${todo.text}`}
        onClick={() => onUpdate(todo.id, { done: !todo.done })}>
        <Icon name="check" />
      </button>
      <div className="item__body">
        {draft === null ? (
          <span className="item__text">{todo.text}</span>
        ) : (
          <form onSubmit={save}>
            <input autoFocus aria-label="Edit task" value={draft}
              onChange={(e) => setDraft(e.target.value)} onBlur={save}
              onKeyDown={(e) => e.key === 'Escape' && setDraft(null)} />
          </form>
        )}
        <small className={late ? 'is-late' : ''}>
          {todo.priority} priority{todo.due && `, ${late ? 'overdue since' : 'due'} ${todo.due}`}
        </small>
      </div>
      <button className="item__action" aria-label="Edit" onClick={() => setDraft(todo.text)}>
        <Icon name="edit" />
      </button>
      <button className="item__action" aria-label="Delete" onClick={() => onRemove(todo.id)}>
        <Icon name="trash" />
      </button>
    </li>
  );
}
